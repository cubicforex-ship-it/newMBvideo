import { execFile } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';
import { config } from '../config';
import type { AppDb } from '../db/app_db';
import {
  MB_MOOD_THEMES,
  applyVisualMatchingToScenes,
  matchAssetForScene,
  splitCaptionIntoBeats,
  type MBCropPreset,
  type MBNarrationStyleId,
  type MBScriptBlueprint,
  type MBVoiceId,
} from '../../shared/mbRahasyaTypes';
import {
  buildEasedKenBurnsFilter,
  buildStaticLoopFilter,
  computeRenderJobProgress,
  mapToXfadeTransition,
} from './mb_render_plan';
import {
  createSilentStereoWav,
  masterVoiceToWav,
  mixFullVideoSoundtrack,
  probeAudioDurationSec,
  synthesizeMbSceneVoice,
} from './mb_audio_engine';
import {
  listMbVisualAssets,
  renderMbArtBackdropPng,
  renderMbCaptionBeatPng,
  renderMbChromeOverlayPng,
  renderMbDepthMaskPng,
  renderMbEmberTilePng,
  renderMbLightLeakPng,
  renderMbParallaxBgPng,
  renderMbScrimOverlayPng,
  resolveMbAssetDiskPath,
} from '../services/mb_visual_service';

const execFileAsync = promisify(execFile);
const FFMPEG_EXEC_OPTS = { maxBuffer: 16 * 1024 * 1024, timeout: 240_000 };

async function runFfmpeg(args: string[], label: string): Promise<void> {
  try {
    await execFileAsync('ffmpeg', args, FFMPEG_EXEC_OPTS);
  } catch (err: unknown) {
    const e = err as { stderr?: string; killed?: boolean; signal?: string; code?: number | string; message?: string };
    const stderrTail = (e.stderr || '').trim().split(/\r?\n/).slice(-6).join(' | ');
    const reason = e.killed
      ? `timed out after ${Math.round(FFMPEG_EXEC_OPTS.timeout / 1000)}s`
      : e.signal
        ? `killed by signal ${e.signal}`
        : `exit ${e.code ?? 'error'}`;
    const detail = stderrTail || (e.message || 'unknown ffmpeg error').slice(-300);
    throw new Error(`FFmpeg ${label} failed (${reason}): ${detail}`);
  }
}

export interface RenderMbVideoResult {
  renderJobId: string;
  outputPath: string;
  fileName: string;
  durationSec: number;
  sizeBytes: number;
  voiceProviderUsed: string;
  voiceName: string;
  fallbackUsed: boolean;
  warnings: string[];
  musicEnabled: boolean;
  sfxEnabled: boolean;
  sceneCount: number;
}

/**
 * Renders a studio-grade 9:16 MB Rahasya short video MP4:
 * - True dual-plane cosine-eased 2.5D Ken Burns parallax (slow soft depth background + sharp feathered foreground hero)
 * - Seam-free double-height dual-layer rising embers & bokeh dust (zero loop gap)
 * - Volumetric golden god-ray light leak on hook & reveal beats
 * - Locked Reels/Shorts safe-zone chrome + kinetic phrase-by-phrase animated captions
 * - Gemini 3.8 Flash TTS Narration Mode (Google AI Studio-style human acting) OR free hi-IN Neural TTS OR custom upload
 * - Broadcast vocal mastering (-15 LUFS) + sidechain-ducked procedural epic drone + hook/reveal SFX
 */
export async function renderMbRahasyaVideo(
  db: AppDb,
  params: {
    jobId?: string;
    scriptId: number;
    blueprint: MBScriptBlueprint;
    voiceProvider?: MBVoiceId;
    narrationStyle?: MBNarrationStyleId;
    customStylePrompt?: string;
    customVoicePath?: string | null;
    musicEnabled?: boolean;
    musicVolume?: number; // 0..1
    sfxEnabled?: boolean;
    brandWordmark?: string;
    brandHandle?: string;
    brandGroupId?: number | null;
  }
): Promise<RenderMbVideoResult> {
  fs.mkdirSync(config.generatedDir, { recursive: true });
  fs.mkdirSync(config.temporaryDir, { recursive: true });

  const jobId =
    params.jobId && /^[a-zA-Z0-9._-]+$/.test(params.jobId)
      ? params.jobId
      : `mb_vid_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const workDir = path.join(config.temporaryDir, jobId);
  fs.mkdirSync(workDir, { recursive: true });

  const fps = 30;
  const xfadeDur = 0.36;
  const preferredProvider: MBVoiceId = params.voiceProvider || 'edge_neural_madhur';
  const musicEnabled = params.musicEnabled !== false;
  const musicVolume = typeof params.musicVolume === 'number' ? Math.max(0, Math.min(1, params.musicVolume)) : 0.45;
  const sfxEnabled = params.sfxEnabled !== false;

  const allAssets = await listMbVisualAssets(db);
  const initialMatched = applyVisualMatchingToScenes(params.blueprint.scenes, params.blueprint.epic, allAssets, {
    preserveAssigned: true,
  });

  if (initialMatched.length === 0) {
    throw new Error('Script has no scenes to render.');
  }

  // Quality guard for already-saved scripts:
  // 1) Never show Mata Lakshmi painting on non-Lakshmi Ramayana/Mahabharata narrative beats.
  // 2) Break 2+ consecutive identical paintings using epic-accurate alternatives or sharply distinct crops.
  const distinctCropCycle: MBCropPreset[] = ['full', 'closeup_top', 'detail_zoom', 'pan_frame_left', 'pan_frame_right'];
  const usedAssetKeysForQa = new Set<string>();
  const matchedScenesRef: typeof initialMatched = [];
  const matchedScenes = initialMatched.map((scene, idx) => {
    const combinedText = `${scene.onScreenCaption || ''} ${scene.narrationDevanagari || ''} ${scene.narrationLine || ''}`.toLowerCase();
    const mentionsLakshmi = /(लक्ष्मी|लक्ष्मि|lakshmi|laxmi|दीपावली|धन\s*देवी|वैभव)/i.test(combinedText);
    const isBadLakshmi = scene.imageAssetKey === 'mb_builtin_deity_laxmi' && !mentionsLakshmi;
    const prevScene = idx > 0 ? matchedScenesRef[idx - 1] : undefined;
    const isRepeat = Boolean(prevScene && prevScene.imageAssetKey && prevScene.imageAssetKey === scene.imageAssetKey);

    let updated = scene;
    if (isBadLakshmi || isRepeat) {
      const candidatePool = allAssets.filter((a) => {
        if (isBadLakshmi && a.assetKey === 'mb_builtin_deity_laxmi') return false;
        if (isRepeat && a.assetKey === prevScene?.imageAssetKey) return false;
        // Prefer same-epic assets when breaking a repeat or fixing Lakshmi mismatch
        if (params.blueprint.epic !== 'connection') {
          return a.epic === params.blueprint.epic || a.epic === 'connection';
        }
        return true;
      });
      const storyChars = Array.from(
        new Set([...(scene.characters || []), ...((params.blueprint.characters || []).filter((c) => c !== prevScene?.characters?.[0]))])
      );
      const fallbackMatch =
        candidatePool.length > 0
          ? matchAssetForScene(
              {
                characters: isRepeat && storyChars.length > 1 ? storyChars : scene.characters || [],
                epic: params.blueprint.epic,
                moodTheme: scene.moodTheme,
                shotType: scene.shotType,
                sceneIndex: idx,
                previousAssetKey: prevScene?.imageAssetKey,
                previousCropPreset: prevScene?.cropPreset,
                usedAssetKeys: usedAssetKeysForQa,
              },
              candidatePool
            )
          : null;

      // Only swap for a repeat when the alternative is a genuine same-epic match (never pull unrelated Mahabharata heroes into Ramayana)
      const safeSwap =
        fallbackMatch &&
        (isBadLakshmi ||
          ((fallbackMatch.asset.epic === params.blueprint.epic || fallbackMatch.asset.epic === 'connection') &&
            !fallbackMatch.isFallback &&
            !fallbackMatch.asset.assetKey.includes('deity_laxmi')));

      if (safeSwap && fallbackMatch) {
        updated = {
          ...scene,
          imageAssetKey: fallbackMatch.asset.assetKey,
          imageAssetId: fallbackMatch.asset.id,
          imageTitle: fallbackMatch.asset.title,
          cropPreset: fallbackMatch.cropPreset,
        };
      } else if (isRepeat) {
        const nextCrop =
          distinctCropCycle.find((c) => c !== prevScene?.cropPreset) || 'closeup_top';
        updated = { ...scene, cropPreset: nextCrop };
      }
    }

    if (updated.imageAssetKey) usedAssetKeysForQa.add(updated.imageAssetKey);
    matchedScenesRef[idx] = updated;
    return updated;
  });

  const manifestJson = JSON.stringify({
    scriptId: params.scriptId,
    title: params.blueprint.title,
    epic: params.blueprint.epic,
    pillar: params.blueprint.pillar,
    hookMood: params.blueprint.hookMood,
    voiceProvider: preferredProvider,
    narrationStyle: params.narrationStyle || 'epic_mystery',
    brandGroupId: params.brandGroupId ?? null,
  });

  await db.run(
    `INSERT INTO render_jobs (
       job_id, job_type, status, progress, format, theme, input_manifest,
       brand_group_id, generation_source, generation_reason, started_at
     ) VALUES (?, 'mb_rahasya_video', 'RUNNING', 5, 'vertical', ?, ?::jsonb, ?, 'mb_rahasya_studio', ?, NOW())
     ON CONFLICT (job_id) DO UPDATE SET
       status = 'RUNNING',
       progress = GREATEST(render_jobs.progress, 5),
       theme = EXCLUDED.theme,
       input_manifest = EXCLUDED.input_manifest,
       started_at = COALESCE(render_jobs.started_at, NOW()),
       error_message = NULL`,
    jobId,
    params.blueprint.themeId,
    manifestJson,
    params.brandGroupId ?? null,
    `MB Rahasya: ${params.blueprint.title}`
  );

  const warnings: string[] = [];
  let voiceProviderUsed = preferredProvider as string;
  let voiceName = preferredProvider === 'edge_neural_swara' ? 'hi-IN-SwaraNeural' : 'hi-IN-MadhurNeural';
  let fallbackUsed = false;

  const useCustomVoice = Boolean(params.customVoicePath && fs.existsSync(params.customVoicePath));
  const clipPaths: string[] = [];
  const sceneDurations: number[] = [];
  const sceneVoiceDurations: number[] = [];
  const sceneStarts: Array<{ startSec: number; role: (typeof matchedScenes)[number]['role']; hookShift: boolean }> = [];

  try {
    // 1. Prepare continuous narration voice track (custom upload OR Gemini 3.8 Narration Mode OR free Edge Hindi Neural)
    const continuousVoiceWav = path.join(workDir, 'voice_full.wav');
    let totalVoiceDur = 0;

    if (useCustomVoice && params.customVoicePath) {
      await masterVoiceToWav(params.customVoicePath, continuousVoiceWav);
      totalVoiceDur = (await probeAudioDurationSec(continuousVoiceWav)) || 30;
      voiceProviderUsed = 'custom_upload';
      voiceName = path.basename(params.customVoicePath);

      const weightSum = matchedScenes.reduce((acc, s) => acc + Math.max(3, s.durationSec || 7), 0);
      for (let i = 0; i < matchedScenes.length; i++) {
        const share = Math.max(3, matchedScenes[i].durationSec || 7) / weightSum;
        const baseDur = Math.max(2.6, totalVoiceDur * share);
        sceneVoiceDurations.push(baseDur);
        sceneDurations.push(baseDur + (i < matchedScenes.length - 1 ? xfadeDur : 0.6));
      }
      await db.run(`UPDATE render_jobs SET progress = 25 WHERE job_id = ?`, jobId);
    } else {
      const voiceSegments: string[] = [];
      const activeHook = params.blueprint.hooks[params.blueprint.selectedHookIndex] || params.blueprint.hooks[0];
      let lockedEdgeVoice: 'hi-IN-MadhurNeural' | 'hi-IN-SwaraNeural' | undefined;
      let skipMaya2ForJob = false;

      for (let i = 0; i < matchedScenes.length; i++) {
        const scene = matchedScenes[i];
        const spokenText =
          i === 0
            ? (activeHook?.spokenDevanagari || scene.narrationDevanagari || activeHook?.spokenLine || scene.narrationLine || scene.onScreenCaption || '').trim()
            : (scene.narrationDevanagari || scene.narrationLine || scene.onScreenCaption || '').trim();

        const synth = await synthesizeMbSceneVoice({
          text: spokenText,
          preferredProvider,
          role: scene.role,
          narrationStyle: params.narrationStyle,
          customStylePrompt: params.customStylePrompt,
          workDir,
          fileStem: `vox_${i}`,
          lockEdgeVoice: lockedEdgeVoice,
          allowGenderSwitch: !lockedEdgeVoice,
          skipMaya2: skipMaya2ForJob,
        });

        if (synth.maya2Unavailable) skipMaya2ForJob = true;
        if (!lockedEdgeVoice && (synth.voiceName === 'hi-IN-MadhurNeural' || synth.voiceName === 'hi-IN-SwaraNeural')) {
          lockedEdgeVoice = synth.voiceName;
        }

        voiceProviderUsed = synth.providerUsed;
        voiceName = synth.voiceName;
        if (synth.fallbackUsed) fallbackUsed = true;
        const synthWarnings = synth.warnings && synth.warnings.length > 0 ? synth.warnings : synth.warning ? [synth.warning] : [];
        for (const w of synthWarnings) {
          if (w && !warnings.includes(w)) warnings.push(w);
        }

        const tailPadSec =
          i === matchedScenes.length - 1
            ? 0.9
            : scene.role === 'reveal' || scene.role === 'twist' || i === 0
              ? 0.45
              : 0.28;
        const padWav = path.join(workDir, `pad_${i}.wav`);
        await createSilentStereoWav(padWav, tailPadSec);

        voiceSegments.push(synth.wavPath, padWav);
        sceneVoiceDurations.push(Math.max(1.5, synth.durationSec));
        const beatClipDur = Math.max(2.8, synth.durationSec + tailPadSec + (i < matchedScenes.length - 1 ? xfadeDur : 0));
        sceneDurations.push(beatClipDur);

        const prog = computeRenderJobProgress('voice', i + 1, matchedScenes.length);
        await db.run(`UPDATE render_jobs SET progress = ? WHERE job_id = ?`, prog, jobId);
      }

      const voxConcatTxt = path.join(workDir, 'vox_concat.txt');
      fs.writeFileSync(
        voxConcatTxt,
        voiceSegments.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n'),
        'utf-8'
      );
      await runFfmpeg(
        [
          '-y',
          '-v',
          'error',
          '-f',
          'concat',
          '-safe',
          '0',
          '-i',
          voxConcatTxt,
          '-c:a',
          'pcm_s16le',
          continuousVoiceWav,
        ],
        'voice_concat'
      );
      totalVoiceDur = (await probeAudioDurationSec(continuousVoiceWav)) || sceneDurations.reduce((a, b) => a + b, 0);
    }

    // 2. Generate shared seamless double-height particle tiles, depth mask, volumetric light leak & continuous dark scrim
    const theme = MB_MOOD_THEMES[params.blueprint.themeId] || MB_MOOD_THEMES.kurukshetra_ember;
    const embersFarPath = path.join(workDir, 'embers_far.png');
    const embersNearPath = path.join(workDir, 'embers_near.png');
    const depthMaskPath = path.join(workDir, 'depth_mask.png');
    const lightLeakPath = path.join(workDir, 'light_leak.png');
    const scrimPath = path.join(workDir, 'scrim.png');

    const [embersFarBuf, embersNearBuf, depthMaskBuf, lightLeakBuf, scrimBuf] = await Promise.all([
      renderMbEmberTilePng(1080, 1920, theme.particleColor, 11, 'far'),
      renderMbEmberTilePng(1080, 1920, theme.highlightColor, 29, 'near'),
      renderMbDepthMaskPng(1080, 1920),
      renderMbLightLeakPng(1080, 1920, theme.highlightColor),
      renderMbScrimOverlayPng(1080, 1920),
    ]);
    fs.writeFileSync(embersFarPath, embersFarBuf);
    fs.writeFileSync(embersNearPath, embersNearBuf);
    fs.writeFileSync(depthMaskPath, depthMaskBuf);
    fs.writeFileSync(lightLeakPath, lightLeakBuf);
    fs.writeFileSync(scrimPath, scrimBuf);

    // 3. Render 2.5D Ken Burns clips WITH each scene's Hindi chrome & kinetic captions composited per-clip
    //    in the strictly non-overlapping window outside xfade transitions (zero text ghosting AND no massive
    //    multi-PNG full-video overlay pass that previously timed out/OOM'd FFmpeg!).
    const roundedSceneDurations = sceneDurations.map((d) => Number(Math.max(2.6, d).toFixed(2)));
    let runningStart = 0;

    for (let i = 0; i < matchedScenes.length; i++) {
      const scene = matchedScenes[i];
      const activeHook = params.blueprint.hooks[params.blueprint.selectedHookIndex] || params.blueprint.hooks[0];
      const spokenLineForScene =
        i === 0
          ? (activeHook?.spokenDevanagari || scene.narrationDevanagari || activeHook?.spokenLine || scene.narrationLine || '').trim()
          : (scene.narrationDevanagari || scene.narrationLine || '').trim();
      const shortCaption =
        i === 0 && activeHook?.onScreenText
          ? activeHook.onScreenText.trim()
          : (scene.onScreenCaption || scene.narrationLine || '').trim();
      // Keep muted Reels viewers informed:
      // - On Hook: if the spoken hook names the main subject from the title (e.g. "जटायु") and the short hook caption omits it, show the full synced hook narration.
      // - On body scenes (non-CTA): if full narration is meaningfully richer (>1.6x words), show synced full-narration subtitles.
      const titleLeadToken = (params.blueprint.title || '').trim().split(/\s+/)[0]?.replace(/[^\p{L}\p{M}\p{N}]/gu, '') || '';
      const shortWords = shortCaption.split(/\s+/).filter(Boolean).length;
      const spokenWords = spokenLineForScene.split(/\s+/).filter(Boolean).length;
      const hookOmitsHero =
        i === 0 &&
        titleLeadToken.length >= 3 &&
        spokenLineForScene.includes(titleLeadToken) &&
        !shortCaption.includes(titleLeadToken);
      const useFullNarrationSubs =
        spokenWords > 0 &&
        (hookOmitsHero || (scene.role !== 'cta' && spokenWords > Math.max(shortWords + 4, Math.round(shortWords * 1.6))));
      const displayCaption = useFullNarrationSubs ? spokenLineForScene : (shortCaption || spokenLineForScene);
      const highlightWords =
        i === 0 && activeHook?.highlightWords?.length
          ? activeHook.highlightWords
          : scene.captionHighlightWords;

      const assetResolved =
        (scene.imageAssetId ? await resolveMbAssetDiskPath(db, scene.imageAssetId) : null) ||
        (scene.imageAssetKey ? await resolveMbAssetDiskPath(db, scene.imageAssetKey) : null) ||
        (allAssets[0] ? await resolveMbAssetDiskPath(db, allAssets[0].id) : null);

      if (!assetResolved) {
        throw new Error(`No visual painting available for scene ${i + 1}. Upload an image in Character Vault.`);
      }

      const dur = roundedSceneDurations[i];
      const isFirstScene = i === 0;
      const isLastScene = i === matchedScenes.length - 1;
      const visibleWindowEnd = Math.max(0.5, dur - (isLastScene ? 0 : xfadeDur));
      const spokenSpan = Math.min(sceneVoiceDurations[i] || dur, Math.max(1.2, visibleWindowEnd));
      const sceneTheme = scene.moodTheme || params.blueprint.themeId;
      const isHook = isFirstScene || scene.role === 'hook';
      const isHeroAccent = isHook || scene.role === 'reveal' || scene.role === 'twist';
      const sceneStartSec = runningStart;
      sceneStarts.push({ startSec: sceneStartSec, role: scene.role, hookShift: scene.hookShift });
      runningStart = sceneStartSec + visibleWindowEnd;

      const bgPath = path.join(workDir, `bg_${i}.png`);
      const artPath = path.join(workDir, `art_${i}.png`);
      const chromePath = path.join(workDir, `chrome_${i}.png`);

      const captionBeats = splitCaptionIntoBeats(displayCaption, 4, useFullNarrationSubs ? 8 : 3);
      const effectiveBeats = captionBeats.length > 0 ? captionBeats : [displayCaption || ' '];

      const [bgBuf, artBuf, chromeBuf, ...beatBufs] = await Promise.all([
        renderMbParallaxBgPng({
          assetPath: assetResolved.filePath,
          moodTheme: sceneTheme,
          width: 540,
          height: 960,
          oversample: 1.15,
        }),
        renderMbArtBackdropPng({
          assetPath: assetResolved.filePath,
          cropPreset: scene.cropPreset,
          moodTheme: sceneTheme,
          width: 1080,
          height: 1920,
          oversample: 1.2,
        }),
        renderMbChromeOverlayPng({
          sceneIndex: scene.sceneIndex,
          role: scene.role,
          epic: params.blueprint.epic,
          pillar: params.blueprint.pillar,
          themeId: sceneTheme,
          sceneCount: matchedScenes.length,
          language: params.blueprint.language || 'hi',
          sourceType: params.blueprint.sourceType,
          sourceRef: params.blueprint.sourceRef,
          width: 1080,
          height: 1920,
          brandWordmark: params.brandWordmark,
          brandHandle: params.brandHandle,
          includeScrims: false,
        }),
        ...effectiveBeats.map((beatText) =>
          renderMbCaptionBeatPng({
            text: beatText,
            highlightWords: highlightWords || [],
            themeId: sceneTheme,
            isHook,
            width: 1080,
            height: 1920,
          })
        ),
      ]);

      fs.writeFileSync(bgPath, bgBuf);
      fs.writeFileSync(artPath, artBuf);
      fs.writeFileSync(chromePath, chromeBuf);

      const beatPaths: string[] = [];
      beatBufs.forEach((buf, bi) => {
        const bp = path.join(workDir, `cap_${i}_${bi}.png`);
        fs.writeFileSync(bp, buf);
        beatPaths.push(bp);
      });

      const clipPath = path.join(workDir, `clip_${i}.mp4`);
      const sceneFrames = Math.max(fps * 2, Math.round(dur * fps));
      const loopTail = buildStaticLoopFilter(sceneFrames, fps);
      const bgMotion = buildEasedKenBurnsFilter(scene.cameraMotion, dur, fps, 0.4, { width: 540, height: 960 });
      const fgMotion = buildEasedKenBurnsFilter(scene.cameraMotion, dur, fps, 1.0, { width: 1080, height: 1920 });

      // Strictly keep text overlays clear of the xfade window on both sides so adjacent scenes never ghost
      const textStart = isFirstScene ? 0 : Math.min(visibleWindowEnd - 0.5, xfadeDur + 0.04);
      const textEnd = isLastScene ? dur : Math.max(textStart + 0.4, visibleWindowEnd - 0.08);
      const chromeDur = Math.max(0.4, textEnd - textStart);
      const chromeFrames = Math.max(2, Math.round(chromeDur * fps) + 2);
      const chromeFadeIn = isFirstScene ? 0 : 0.14;
      const chromeFadeOut = isLastScene ? 0 : 0.10;

      const sceneInputs: string[] = [
        '-i', bgPath,
        '-i', artPath,
        '-i', depthMaskPath,
        '-i', embersFarPath,
        '-i', embersNearPath,
        '-i', lightLeakPath,
        '-i', scrimPath,
        '-i', chromePath,
        ...beatPaths.flatMap((bp) => ['-i', bp]),
      ];

      // Pre-convert static PNG overlays to yuva420p/gray ONCE before loop (avoids 200+ RGBA->YUVA conversions/layer!)
      const filterParts: string[] = [
        // Layer 0: Slower blurred deep atmosphere plane (stays in yuv420p — no rgba roundtrip!)
        `[0:v]${bgMotion},scale=1080:1920:flags=fast_bilinear,format=yuv420p[bg_plane]`,
        // Layer 1: Faster sharp hero painting feathered with radial focus mask
        `[1:v]${fgMotion},format=yuva420p[fg_raw]`,
        `[2:v]format=gray,${loopTail}[dmask]`,
        `[fg_raw][dmask]alphamerge[fg_plane]`,
        `[bg_plane][fg_plane]overlay=0:0:shortest=1[scene_25d]`,
        // Layer 2 & 3: Vertically seamless dual-depth rising embers & foreground bokeh
        `[3:v]format=yuva420p,${loopTail}[em_far]`,
        `[scene_25d][em_far]overlay=x='8*sin(t*0.75)':y='-mod(t*48,1920)':shortest=1[with_far]`,
        `[4:v]format=yuva420p,${loopTail}[em_near]`,
        `[with_far][em_near]overlay=x='16*sin(t*0.48+1.1)':y='-mod(t*88,1920)':shortest=1[with_near]`,
        // Layer 4: Subtle volumetric warm light leak (single-frame alpha bake BEFORE loop)
        `[5:v]format=yuva420p,colorchannelmixer=aa=${isHeroAccent ? '0.62' : '0.32'},${loopTail}[leak]`,
        `[with_near][leak]overlay=0:0:shortest=1[with_leak]`,
        // Layer 4b: Continuous dark cinema scrims held steady through xfade (zero transition brightness flash!)
        `[6:v]format=yuva420p,${loopTail}[scrim]`,
        `[with_leak][scrim]overlay=0:0:shortest=1[with_scrim]`,
      ];

      // Layer 5: Scene chrome overlay text/badges only (safe outside xfade overlap window)
      const chromeFades: string[] = [];
      if (chromeFadeIn > 0) {
        chromeFades.push(`fade=t=in:st=0:d=${chromeFadeIn.toFixed(2)}:alpha=1`);
      }
      if (chromeFadeOut > 0) {
        chromeFades.push(`fade=t=out:st=${Math.max(0.05, chromeDur - chromeFadeOut).toFixed(2)}:d=${chromeFadeOut.toFixed(2)}:alpha=1`);
      }
      filterParts.push(
        `[7:v]format=yuva420p,${buildStaticLoopFilter(chromeFrames, fps)}${chromeFades.length ? `,${chromeFades.join(',')}` : ''},setpts=PTS+${textStart.toFixed(3)}/TB[ov_chrome]`
      );
      let currentLabel = '[with_chrome]';
      filterParts.push(
        `[with_scrim][ov_chrome]overlay=0:0:enable='between(t,${textStart.toFixed(2)},${textEnd.toFixed(2)})':eof_action=pass${currentLabel}`
      );

      // Layer 6+: Animated phrase-by-phrase Hindi caption beats inside the spoken span
      const beatWordWeights = effectiveBeats.map((b) => Math.max(1, b.trim().split(/\s+/).filter(Boolean).length));
      const totalBeatWords = beatWordWeights.reduce((a, b) => a + b, 0);
      let beatCursor = textStart + (isFirstScene ? 0.04 : 0.0);
      const capWindowEnd = Math.min(textEnd, Math.max(beatCursor + 0.5, textStart + spokenSpan + 0.2));
      const usableCapSpan = Math.max(0.5, capWindowEnd - beatCursor);

      beatPaths.forEach((_, bi) => {
        const inputIdx = 8 + bi;
        const share = beatWordWeights[bi] / Math.max(1, totalBeatWords);
        const bStart = beatCursor;
        const bEnd = bi === beatPaths.length - 1 ? capWindowEnd : Math.min(capWindowEnd, bStart + usableCapSpan * share);
        beatCursor = bEnd;
        const bDur = Math.max(0.35, bEnd - bStart);
        const bFrames = Math.max(2, Math.round(bDur * fps) + 2);
        const fadeIn = Math.min(0.14, bDur * 0.25);
        const fadeOut = Math.min(0.12, bDur * 0.22);
        const isLastBeat = bi === beatPaths.length - 1;
        const ovLbl = `[ov_cap_${bi}]`;
        const nextLbl = isLastBeat ? '[outv]' : `[with_cap_${bi}]`;

        filterParts.push(
          `[${inputIdx}:v]format=yuva420p,${buildStaticLoopFilter(bFrames, fps)},fade=t=in:st=0:d=${fadeIn.toFixed(2)}:alpha=1,fade=t=out:st=${Math.max(0.05, bDur - fadeOut).toFixed(2)}:d=${fadeOut.toFixed(2)}:alpha=1,setpts=PTS+${bStart.toFixed(3)}/TB${ovLbl}`
        );
        filterParts.push(
          `${currentLabel}${ovLbl}overlay=0:0:enable='between(t,${bStart.toFixed(2)},${(bStart + bDur).toFixed(2)})':eof_action=pass${isLastBeat ? ',format=yuv420p' : ''}${nextLbl}`
        );
        currentLabel = nextLbl;
      });

      await runFfmpeg(
        [
          '-y',
          '-v',
          'error',
          '-threads',
          '0',
          ...sceneInputs,
          '-filter_complex',
          filterParts.join(';'),
          '-map',
          '[outv]',
          '-c:v',
          'libx264',
          '-preset',
          'ultrafast',
          '-crf',
          '20',
          '-pix_fmt',
          'yuv420p',
          '-r',
          String(fps),
          '-t',
          dur.toFixed(2),
          '-an',
          clipPath,
        ],
        `scene_${i + 1}`
      );

      for (const tmpImg of [bgPath, artPath, chromePath, ...beatPaths]) {
        try {
          fs.unlinkSync(tmpImg);
        } catch {
          // ignore per-scene cleanup error
        }
      }

      clipPaths.push(clipPath);
      const prog = computeRenderJobProgress('scene', i + 1, matchedScenes.length);
      await db.run(`UPDATE render_jobs SET progress = ? WHERE job_id = ?`, prog, jobId);
    }

    // 4. Chain real FFmpeg xfade transitions across finished scene clips (already carrying crisp non-overlapping Hindi chrome + captions)
    const videoOnlyPath = path.join(workDir, 'video_composited.mp4');
    if (clipPaths.length === 1) {
      fs.copyFileSync(clipPaths[0], videoOnlyPath);
    } else {
      const inputs = clipPaths.flatMap((p) => ['-i', p]);
      const parts: string[] = [];
      let prevLabel = '[0:v]';
      let offset = Math.max(0.5, roundedSceneDurations[0] - xfadeDur);
      for (let i = 1; i < clipPaths.length; i++) {
        const trans = mapToXfadeTransition(matchedScenes[i].transition, matchedScenes[i].hookShift);
        const outLabel = i === clipPaths.length - 1 ? '[vfinal]' : `[v${i}]`;
        parts.push(`${prevLabel}[${i}:v]xfade=transition=${trans}:duration=${xfadeDur.toFixed(2)}:offset=${offset.toFixed(2)}${outLabel}`);
        prevLabel = outLabel;
        offset += Math.max(0.5, roundedSceneDurations[i] - xfadeDur);
      }

      await runFfmpeg(
        [
          '-y',
          '-v',
          'error',
          '-threads',
          '0',
          ...inputs,
          '-filter_complex',
          parts.join(';'),
          '-map',
          '[vfinal]',
          '-c:v',
          'libx264',
          '-preset',
          'veryfast',
          '-crf',
          '20',
          '-pix_fmt',
          'yuv420p',
          '-r',
          String(fps),
          '-vsync',
          'cfr',
          videoOnlyPath,
        ],
        'xfade_join'
      );
    }

    await db.run(`UPDATE render_jobs SET progress = ? WHERE job_id = ?`, computeRenderJobProgress('mux'), jobId);

    const visualDuration = (await probeAudioDurationSec(videoOnlyPath)) || Math.max(totalVoiceDur, runningStart);

    // Export a crisp clean cover thumbnail from frame 0.8s (mid-hook, zero dissolve!)
    const coverFileName = `${jobId}_cover.jpg`;
    const coverAbsPath = path.join(config.generatedDir, coverFileName);
    await runFfmpeg(
      ['-y', '-v', 'error', '-ss', '0.8', '-i', videoOnlyPath, '-frames:v', '1', '-q:v', '2', coverAbsPath],
      'cover_extract'
    ).catch(() => undefined);

    // 5. Mix full unbroken soundtrack: voice + sidechain-ducked epic drone + hook/reveal SFX
    const finalAudioWav = path.join(workDir, 'soundtrack_master.wav');
    await mixFullVideoSoundtrack({
      totalDurationSec: visualDuration,
      voiceWavPath: continuousVoiceWav,
      themeId: params.blueprint.themeId,
      sceneStartsSec: sceneStarts,
      musicEnabled,
      musicVolume,
      sfxEnabled,
      workDir,
      outWavPath: finalAudioWav,
    });

    // 6. Mux final broadcast-quality 1080x1920 MP4
    const fileName = `${jobId}.mp4`;
    const outAbsPath = path.join(config.generatedDir, fileName);
    await runFfmpeg(
      [
        '-y',
        '-v',
        'error',
        '-threads',
        '2',
        '-i',
        videoOnlyPath,
        '-i',
        finalAudioWav,
        '-map',
        '0:v:0',
        '-map',
        '1:a:0',
        '-c:v',
        'copy',
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-ar',
        '48000',
        '-ac',
        '2',
        '-shortest',
        '-movflags',
        '+faststart',
        outAbsPath,
      ],
      'final_mux'
    );

    const stat = fs.statSync(outAbsPath);
    const totalDuration = await probeAudioDurationSec(outAbsPath);

    await db.run(
      `UPDATE render_jobs
       SET status = 'COMPLETED',
           progress = 100,
           output_path = ?,
           validation_report = ?::jsonb,
           completed_at = NOW()
       WHERE job_id = ?`,
      outAbsPath,
      JSON.stringify({
        durationSec: totalDuration,
        sizeBytes: stat.size,
        sceneCount: clipPaths.length,
        voiceProviderUsed,
        voiceName,
        fallbackUsed,
        warnings,
        musicEnabled,
        sfxEnabled,
        resolution: '1080x1920',
        fps,
        coverFileName: fs.existsSync(coverAbsPath) ? coverFileName : null,
        codec: 'h264',
        audioCodec: 'aac 192k 48kHz',
      }),
      jobId
    );

    await db.run(
      `UPDATE mb_scripts
       SET video_path = ?, render_job_id = ?, status = 'rendered', updated_at = NOW()
       WHERE id = ?`,
      outAbsPath,
      jobId,
      params.scriptId
    );

    const fileHash = crypto.createHash('sha256').update(`${jobId}:${stat.size}:${stat.mtimeMs}`).digest('hex');
    await db
      .run(
        `INSERT INTO media_assets (asset_type, title, file_path, file_hash, metadata)
         VALUES ('video_mp4', ?, ?, ?, ?::jsonb)`,
        params.blueprint.title,
        outAbsPath,
        fileHash,
        JSON.stringify({
          jobId,
          scriptId: params.scriptId,
          source: 'mb_rahasya_studio',
          width: 1080,
          height: 1920,
          sizeBytes: stat.size,
          validation: {
            width: 1080,
            height: 1920,
            durationSec: totalDuration,
            fileSizeBytes: stat.size,
          },
        })
      )
      .catch(() => undefined);

    return {
      renderJobId: jobId,
      outputPath: outAbsPath,
      fileName,
      durationSec: totalDuration,
      sizeBytes: stat.size,
      voiceProviderUsed,
      voiceName,
      fallbackUsed,
      warnings,
      musicEnabled,
      sfxEnabled,
      sceneCount: clipPaths.length,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db.run(
      `UPDATE render_jobs SET status = 'FAILED', error_message = ?, completed_at = NOW() WHERE job_id = ?`,
      msg.slice(0, 800),
      jobId
    );
    throw err;
  } finally {
    try {
      fs.rmSync(workDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup error
    }
  }
}
