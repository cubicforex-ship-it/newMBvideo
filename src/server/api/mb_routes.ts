import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { Router } from 'express';
import { z } from 'zod';
import { config } from '../config';
import { getAppDb } from '../db/database';
import { isUniqueConstraintError } from '../db/app_db';
import {
  MB_BRAND_DEFAULTS,
  MB_CHARACTER_BIBLE,
  MB_MOOD_THEME_LIST,
  applyVisualMatchingToScenes,
  buildCharacterStyleLock,
  buildMultiPlatformSeoPack,
  extractCharactersFromText,
  formatYouTubeShortsTitle,
  normalizeCharacterId,
  pickThemeForEpicAndMood,
  type MBDurationSec,
  type MBEpic,
  type MBHookMood,
  type MBMoodThemeId,
  type MBPillar,
  type MBScriptBlueprint,
  type MBScriptRecord,
  type MBShotType,
  type MBSourceType,
  type MBStoryRecord,
  type MBVoiceId,
} from '../../shared/mbRahasyaTypes';
import { stripAnyDisclaimer } from '../../shared/legalDisclaimer';
import {
  formatCompliantPostCopy,
  listPublicSocialAccounts,
  PLATFORM_POLICIES,
  publishVideoToPlatform,
  resolvePlatformCredentials,
  type SocialPlatform,
} from '../engines/social_publisher';
import {
  computeStaggeredIstSlot,
  getAutopilotConfig,
  getNowIstParts,
  listSocialProfiles,
  publishSocialQueueItemNow,
} from '../services/autopilot_service';
import { generateMbHinglishScriptWithGemini } from '../services/mb_gemini_service';
import {
  deleteUploadedMbVisualAsset,
  listMbVisualAssets,
  renderMbSceneFramePng,
  resolveMbAssetDiskPath,
  saveUploadedMbVisualAsset,
} from '../services/mb_visual_service';
import { renderMbRahasyaVideo } from '../engines/mb_video_renderer';
import { sanitizeHttpErrorStatus } from '../engines/mb_render_plan';
import { masterVoiceToWav, synthesizeMbSceneVoice } from '../engines/mb_audio_engine';
import {
  DEFAULT_MAYA_TTS_VOICE,
  getEffectiveCustomTtsConfig,
  probeCustomTtsHealth,
  saveCustomTtsConfig,
  synthesizeViaCustomTtsApi,
} from '../engines/maya_tts_client';
import { generateMbCarouselDeck } from '../engines/mb_carousel_engine';
import { workerPool } from '../services/worker_pool_service';
import { MB_DESIGN_CATALOG } from '../../shared/mbDesignsCatalog';

const epicEnum = z.enum(['mahabharata', 'ramayana', 'connection']);
const pillarEnum = z.enum([
  'hidden_fact',
  'untold_story',
  'mystery',
  'forgotten_character',
  'secret_event',
  'surprising_connection',
  'ancient_knowledge',
]);
const hookMoodEnum = z.enum([
  'emotional',
  'enthusiastic',
  'strange',
  'question',
  'twist',
  'connection',
]);
const themeEnum = z.enum([
  'kurukshetra_ember',
  'dwarka_sapphire',
  'ayodhya_dawn',
  'dandaka_mist',
  'lanka_obsidian',
  'kailash_silver',
]);
const shotTypeEnum = z.enum([
  'establishing_wide',
  'hero_portrait',
  'dramatic_closeup',
  'duo_confrontation',
  'action_midshot',
  'divine_reveal',
  'artifact_detail',
]);
const voiceEnum = z.enum([
  'maya2_tts',
  'gemini_narration_charon',
  'gemini_narration_fenrir',
  'gemini_narration_orus',
  'gemini_narration_kore',
  'gemini_narration_aoede',
  'gemini_narration_lite',
  'edge_neural_madhur',
  'edge_neural_swara',
  'google_tts',
  'mithi_v2_flash',
]);
const narrationStyleEnum = z.enum([
  'epic_mystery',
  'emotional_storyteller',
  'intense_thriller',
  'calm_scholar',
  'dramatic_trailer',
]);

function parseJsonObject<T>(val: unknown, fallback: T): T {
  if (val && typeof val === 'object' && !Array.isArray(val)) return val as T;
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      return parsed && typeof parsed === 'object' ? (parsed as T) : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
}

function parseJsonArray(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((x) => String(x));
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed.map((x) => String(x)) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function rowToStoryRecord(row: Record<string, unknown>): MBStoryRecord {
  const script = parseJsonObject<MBScriptBlueprint>(row.script_json, {} as MBScriptBlueprint);
  return {
    id: Number(row.id),
    storyKey: String(row.story_key || ''),
    epic: (row.epic || 'mahabharata') as MBEpic,
    pillar: (row.pillar || 'hidden_fact') as MBPillar,
    sourceType: (row.source_type || 'vyasa_mahabharata') as MBSourceType,
    sourceRef: String(row.source_ref || ''),
    title: String(row.title || ''),
    summary: String(row.summary || ''),
    characters: parseJsonArray(row.characters_json),
    defaultHookMood: (row.default_hook_mood || 'question') as MBHookMood,
    defaultTheme: (row.default_theme || 'kurukshetra_ember') as MBMoodThemeId,
    script,
    status: row.status === 'used' ? 'used' : 'ready',
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

function rowToScriptRecord(row: Record<string, unknown>): MBScriptRecord {
  const videoPath = row.video_path ? String(row.video_path) : null;
  const audioPath = row.audio_path ? String(row.audio_path) : null;
  const renderJobId = row.render_job_id ? String(row.render_job_id) : null;
  const customVoiceAvailable = Boolean(audioPath && fs.existsSync(audioPath));
  const resolvedVideoExists = Boolean(
    renderJobId &&
      ((videoPath && fs.existsSync(videoPath)) ||
        (/^[a-zA-Z0-9._-]+$/.test(renderJobId) &&
          fs.existsSync(path.join(config.generatedDir, `${renderJobId}.mp4`))))
  );
  return {
    id: Number(row.id),
    storyId: row.story_id ? Number(row.story_id) : null,
    title: String(row.title || ''),
    epic: (row.epic || 'mahabharata') as MBEpic,
    pillar: (row.pillar || 'hidden_fact') as MBPillar,
    hookMood: (row.hook_mood || 'question') as MBHookMood,
    selectedHookIndex: Number(row.selected_hook_index || 0),
    durationSec: (Number(row.duration_sec || 60) as MBDurationSec),
    themeId: (row.theme_id || 'kurukshetra_ember') as MBMoodThemeId,
    voiceProvider: (row.voice_provider || 'edge_neural_madhur') as MBVoiceId,
    script: parseJsonObject<MBScriptBlueprint>(row.script_json, {} as MBScriptBlueprint),
    renderJobId,
    videoAvailable: resolvedVideoExists,
    customVoiceAvailable,
    customVoiceName: customVoiceAvailable && audioPath ? path.basename(audioPath) : null,
    status: row.status === 'rendered' || resolvedVideoExists ? 'rendered' : 'draft',
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

async function getMbBrandMeta() {
  const db = getAppDb();
  const brand = await db.get<{
    id: number;
    name: string;
    brand_wordmark: string | null;
    handle_label: string | null;
    website_label: string | null;
    cta_tagline: string | null;
    voice_provider: string | null;
  }>(
    `SELECT id, name, brand_wordmark, handle_label, website_label, cta_tagline, voice_provider
     FROM brand_groups ORDER BY id ASC LIMIT 1`
  );
  return {
    id: brand ? Number(brand.id) : null,
    name: brand?.name || MB_BRAND_DEFAULTS.name,
    wordmark: brand?.brand_wordmark || MB_BRAND_DEFAULTS.wordmark,
    handle: brand?.handle_label || MB_BRAND_DEFAULTS.handle,
    website: brand?.website_label || MB_BRAND_DEFAULTS.website,
    tagline: brand?.cta_tagline || MB_BRAND_DEFAULTS.tagline,
    voiceProvider: (brand?.voice_provider || 'edge_neural_madhur') as MBVoiceId,
  };
}

export function createMbRahasyaRouter(): Router {
  const router = Router();

  // ---------------- OVERVIEW ----------------
  router.get('/overview', async (_req, res) => {
    const db = getAppDb();
    const [brand, storiesCountRow, assets, scriptsRows, ttsCfg] = await Promise.all([
      getMbBrandMeta(),
      db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM mb_stories`),
      listMbVisualAssets(db),
      db.all<Record<string, unknown>>(`SELECT * FROM mb_scripts ORDER BY updated_at DESC LIMIT 20`),
      getEffectiveCustomTtsConfig(db),
    ]);

    res.json({
      brand,
      geminiConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
      maya2Tts: {
        url: ttsCfg.url,
        hasApiKey: ttsCfg.hasApiKey,
        maskedKeyHint: ttsCfg.maskedKeyHint,
      },
      stats: {
        stories: Number(storiesCountRow?.c || 0),
        visualAssets: assets.length,
        scripts: scriptsRows.length,
        renderedVideos: scriptsRows.filter((r) => r.status === 'rendered').length,
      },
      characters: MB_CHARACTER_BIBLE,
      themes: MB_MOOD_THEME_LIST,
      assets,
      recentScripts: scriptsRows.map(rowToScriptRecord),
    });
  });

  // ---------------- CUSTOM TTS API CONFIG & LIVE TEST (MAYA2 HINDI TTS) ----------------
  router.get('/tts-config', async (_req, res) => {
    const db = getAppDb();
    const cfg = await getEffectiveCustomTtsConfig(db);
    const health = await probeCustomTtsHealth(cfg.url, cfg.apiKey, 4500);
    res.json({
      url: cfg.url,
      hasApiKey: cfg.hasApiKey,
      maskedKeyHint: cfg.maskedKeyHint,
      source: cfg.source,
      health,
    });
  });

  router.patch('/tts-config', async (req, res) => {
    const schema = z.object({
      url: z.string().min(8).max(400),
      apiKey: z.string().max(400).optional(),
      clearApiKey: z.boolean().optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid TTS API configuration payload.' });
      return;
    }
    const db = getAppDb();
    try {
      const cfg = await saveCustomTtsConfig(db, parsed.data);
      const health = await probeCustomTtsHealth(cfg.url, cfg.apiKey, 4500);
      res.json({
        url: cfg.url,
        hasApiKey: cfg.hasApiKey,
        maskedKeyHint: cfg.maskedKeyHint,
        source: cfg.source,
        health,
      });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Could not save TTS API settings.' });
    }
  });

  router.post('/tts-config/test', async (req, res) => {
    const schema = z.object({
      text: z.string().min(1).max(1200).default('नमस्ते, एमबी रहस्य में आपका स्वागत है।'),
      lang: z.enum(['hi', 'en']).default('hi'),
      voice: z.string().max(120).optional(),
      normalize: z.boolean().optional(),
      url: z.string().max(400).optional(),
      apiKey: z.string().max(400).optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Enter text (1-1200 chars) to test the TTS API.' });
      return;
    }
    const db = getAppDb();
    const saved = await getEffectiveCustomTtsConfig(db);
    const targetUrl = (parsed.data.url || '').trim() || saved.url;
    const targetKey = (parsed.data.apiKey || '').trim() || saved.apiKey;
    const targetVoice = (parsed.data.voice || '').trim() || DEFAULT_MAYA_TTS_VOICE;
    const targetNormalize = parsed.data.normalize ?? true;

    const tmpDir = path.join(config.temporaryDir, `maya2_test_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`);
    fs.mkdirSync(tmpDir, { recursive: true });
    try {
      const rawWav = path.join(tmpDir, 'raw.wav');
      const masteredWav = path.join(tmpDir, 'mastered.wav');
      const out = await synthesizeViaCustomTtsApi({
        baseUrl: targetUrl,
        apiKey: targetKey,
        text: parsed.data.text,
        lang: parsed.data.lang,
        voice: targetVoice,
        normalize: targetNormalize,
        outWavPath: rawWav,
      });
      await masterVoiceToWav(rawWav, masteredWav);
      const buf = fs.readFileSync(masteredWav);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-Voice-Provider', 'maya2_tts');
      res.setHeader('X-Voice-Name', `${out.serviceName} (${out.voiceUsed})`);
      res.setHeader('X-Voice-Fallback', '0');
      res.setHeader('X-Upstream-Bytes', String(out.byteLength));
      res.setHeader('X-Voice-Endpoint', out.endpoint);
      res.setHeader('Cache-Control', 'no-store');
      res.send(buf);
    } catch (mayaErr) {
      try {
        const fallback = await synthesizeMbSceneVoice({
          text: parsed.data.text,
          preferredProvider: 'edge_neural_madhur',
          role: 'hook',
          workDir: tmpDir,
          fileStem: 'maya_fallback',
        });
        const buf = fs.readFileSync(fallback.wavPath);
        const safeWarn = (mayaErr instanceof Error ? mayaErr.message : 'Maya2 TTS unavailable')
          .replace(/[\r\n]+/g, ' ')
          .slice(0, 180);
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('X-Voice-Provider', fallback.providerUsed);
        res.setHeader('X-Voice-Name', fallback.voiceName);
        res.setHeader('X-Voice-Fallback', '1');
        res.setHeader('X-Voice-Warning', safeWarn);
        res.setHeader('Cache-Control', 'no-store');
        res.send(buf);
      } catch (fallbackErr) {
        const statusCode = sanitizeHttpErrorStatus((fallbackErr as Error & { statusCode?: number }).statusCode || 424);
        res.status(statusCode).json({
          error: fallbackErr instanceof Error ? fallbackErr.message : 'Maya2 TTS and default free TTS fallback failed.',
          upstreamUrl: targetUrl,
        });
      }
    } finally {
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* ignore */ }
    }
  });

  // ---------------- STORY VAULT ----------------
  router.get('/stories', async (req, res) => {
    const db = getAppDb();
    const epic = typeof req.query.epic === 'string' ? req.query.epic : 'all';
    const pillar = typeof req.query.pillar === 'string' ? req.query.pillar : 'all';
    const character = typeof req.query.character === 'string' ? req.query.character : 'all';

    const rows = await db.all<Record<string, unknown>>(`SELECT * FROM mb_stories ORDER BY id ASC`);
    let stories = rows.map(rowToStoryRecord);

    if (epic !== 'all') stories = stories.filter((s) => s.epic === epic);
    if (pillar !== 'all') stories = stories.filter((s) => s.pillar === pillar);
    if (character !== 'all') {
      const norm = normalizeCharacterId(character) || character.toLowerCase();
      stories = stories.filter((s) => s.characters.map((c) => c.toLowerCase()).includes(norm));
    }

    res.json({ stories });
  });

  router.post('/stories', async (req, res) => {
    const schema = z.object({
      title: z.string().min(4).max(180),
      summary: z.string().min(6).max(600),
      epic: epicEnum.default('mahabharata'),
      pillar: pillarEnum.default('hidden_fact'),
      sourceType: z
        .enum(['valmiki_ramayana', 'vyasa_mahabharata', 'puranic', 'regional_folk'])
        .default('vyasa_mahabharata'),
      sourceRef: z.string().max(180).default(''),
      characters: z.array(z.string()).default([]),
      defaultHookMood: hookMoodEnum.default('question'),
      defaultTheme: themeEnum.optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid story fields.', details: parsed.error.flatten() });
      return;
    }

    const db = getAppDb();
    const d = parsed.data;
    const chars = Array.from(
      new Set([
        ...d.characters.map((c) => normalizeCharacterId(c) || c.toLowerCase()).filter(Boolean),
        ...extractCharactersFromText(`${d.title} ${d.summary}`),
      ])
    );
    const themeId = d.defaultTheme || pickThemeForEpicAndMood(d.epic, d.defaultHookMood);
    const storyKey = `custom_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

    const blueprint: MBScriptBlueprint = {
      title: d.title,
      epic: d.epic,
      pillar: d.pillar,
      sourceType: d.sourceType,
      sourceRef: d.sourceRef || (d.epic === 'ramayana' ? 'Valmiki Ramayana' : 'Vyasa Mahabharata'),
      language: 'hi',
      artStyle: 'cinematic_realistic_painting',
      durationSec: 60,
      hookMood: d.defaultHookMood,
      selectedHookIndex: 0,
      themeId,
      characters: chars,
      hooks: [
        {
          index: 0,
          mood: d.defaultHookMood,
          label: 'Opening Hook',
          spokenLine: `${d.title} — इसके पीछे का असली सच सुनकर आप दंग रह जाएंगे!`,
          spokenDevanagari: `${d.title} — इसके पीछे का असली सच सुनकर आप दंग रह जाएंगे!`,
          onScreenText: d.title,
          highlightWords: d.title.split(/\s+/).slice(0, 2),
        },
      ],
      ctaLoopLine: 'ऐसे ही अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
      seoTitle: `${d.title} | एमबी रहस्य`,
      seoDescription: d.summary,
      hashtags: [...MB_BRAND_DEFAULTS.hashtags],
      scenes: [
        {
          sceneIndex: 0,
          label: 'Hook',
          role: 'hook',
          hookShift: true,
          durationSec: 12,
          narrationLine: `${d.title} — इसके पीछे का असली सच सुनकर आप दंग रह जाएंगे!`,
          narrationDevanagari: `${d.title} — इसके पीछे का असली सच सुनकर आप दंग रह जाएंगे!`,
          onScreenCaption: d.title,
          captionHighlightWords: d.title.split(/\s+/).slice(0, 2),
          characters: chars,
          shotType: 'hero_portrait',
          cameraMotion: 'zoom_in_punch',
          transition: 'fadeblack',
          moodTheme: themeId,
          cropPreset: 'closeup_top',
          imageAssetKey: '',
          imagePrompt: `${d.title}. ${buildCharacterStyleLock(chars)}`,
        },
        {
          sceneIndex: 1,
          label: 'Story',
          role: 'setup',
          hookShift: false,
          durationSec: 16,
          narrationLine: d.summary,
          narrationDevanagari: d.summary,
          onScreenCaption: d.summary.slice(0, 72),
          captionHighlightWords: [],
          characters: chars,
          shotType: 'establishing_wide',
          cameraMotion: 'slow_push',
          transition: 'dissolve',
          moodTheme: themeId,
          cropPreset: 'full',
          imageAssetKey: '',
          imagePrompt: `${d.summary}. ${buildCharacterStyleLock(chars)}`,
        },
        {
          sceneIndex: 2,
          label: 'CTA',
          role: 'cta',
          hookShift: false,
          durationSec: 8,
          narrationLine: 'ऐसे ही अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
          narrationDevanagari: 'ऐसे ही अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
          onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
          captionHighlightWords: ['एमबी', 'रहस्य'],
          characters: chars,
          shotType: 'establishing_wide',
          cameraMotion: 'drift_up',
          transition: 'fade',
          moodTheme: themeId,
          cropPreset: 'pan_frame_right',
          imageAssetKey: '',
          imagePrompt: `Wide dramatic twilight scene. ${buildCharacterStyleLock(chars)}`,
        },
      ],
      generator: 'curated_vault',
    };

    const inserted = await db.get<{ id: number }>(
      `INSERT INTO mb_stories (
         story_key, epic, pillar, source_type, source_ref, title, summary,
         characters_json, default_hook_mood, default_theme, script_json, status
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?::jsonb, ?, ?, ?::jsonb, 'ready')
       RETURNING id`,
      storyKey,
      d.epic,
      d.pillar,
      d.sourceType,
      d.sourceRef,
      d.title,
      d.summary,
      JSON.stringify(chars),
      d.defaultHookMood,
      themeId,
      JSON.stringify(blueprint)
    );
    const row = await db.get<Record<string, unknown>>(`SELECT * FROM mb_stories WHERE id = ?`, inserted!.id);
    res.status(201).json({ story: rowToStoryRecord(row!) });
  });

  // ---------------- CHARACTER & SCENE VISUAL VAULT ----------------
  router.get('/assets', async (req, res) => {
    const db = getAppDb();
    const character = typeof req.query.character === 'string' ? req.query.character : undefined;
    const assets = await listMbVisualAssets(db, character);
    res.json({ assets });
  });

  router.get('/assets/:id/image', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid asset ID.' });
      return;
    }
    const resolved = await resolveMbAssetDiskPath(db, id);
    if (!resolved) {
      res.status(404).json({ error: 'Visual asset not found.' });
      return;
    }
    res.setHeader('Content-Type', resolved.mimeType);
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.sendFile(resolved.filePath);
  });

  router.post('/assets/upload', async (req, res) => {
    const schema = z.object({
      title: z.string().min(2).max(120),
      epic: epicEnum.default('mahabharata'),
      characters: z.array(z.string()).min(1, 'Tag at least one character.'),
      moodTags: z.array(themeEnum).default(['kurukshetra_ember']),
      shotType: shotTypeEnum.default('hero_portrait'),
      dataUrl: z.string().min(100),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid upload payload.', details: parsed.error.flatten() });
      return;
    }
    try {
      const db = getAppDb();
      const asset = await saveUploadedMbVisualAsset(db, parsed.data);
      res.status(201).json({ asset });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Image upload failed.' });
    }
  });

  router.delete('/assets/:id', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid asset ID.' });
      return;
    }
    try {
      const deleted = await deleteUploadedMbVisualAsset(db, id);
      if (!deleted) {
        res.status(404).json({ error: 'Asset not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Cannot delete asset.' });
    }
  });

  // ---------------- SCRIPTS & GENERATION ----------------
  router.get('/scripts', async (_req, res) => {
    const db = getAppDb();
    const rows = await db.all<Record<string, unknown>>(`SELECT * FROM mb_scripts ORDER BY updated_at DESC LIMIT 50`);
    res.json({ scripts: rows.map(rowToScriptRecord) });
  });

  router.get('/scripts/:id', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const row = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!row) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    res.json({ script: rowToScriptRecord(row) });
  });

  router.post('/scripts/from-story', async (req, res) => {
    const schema = z.object({
      storyId: z.number().int().positive(),
      voiceProvider: voiceEnum.optional(),
      hookMood: hookMoodEnum.optional(),
      themeId: themeEnum.optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid story selection.' });
      return;
    }
    const db = getAppDb();
    const storyRow = await db.get<Record<string, unknown>>(
      `SELECT * FROM mb_stories WHERE id = ? LIMIT 1`,
      parsed.data.storyId
    );
    if (!storyRow) {
      res.status(404).json({ error: 'Story not found.' });
      return;
    }
    const story = rowToStoryRecord(storyRow);
    const assets = await listMbVisualAssets(db);
    const brand = await getMbBrandMeta();

    const themeId = parsed.data.themeId || story.defaultTheme;
    const hookIdx = parsed.data.hookMood
      ? Math.max(0, story.script.hooks.findIndex((h) => h.mood === parsed.data.hookMood))
      : story.script.selectedHookIndex || 0;

    const matchedScenes = applyVisualMatchingToScenes(
      story.script.scenes.map((s, idx) => ({
        ...s,
        moodTheme: themeId,
        narrationLine: idx === 0 && story.script.hooks[hookIdx] ? story.script.hooks[hookIdx].spokenLine : s.narrationLine,
        onScreenCaption: idx === 0 && story.script.hooks[hookIdx] ? story.script.hooks[hookIdx].onScreenText : s.onScreenCaption,
        captionHighlightWords: idx === 0 && story.script.hooks[hookIdx] ? story.script.hooks[hookIdx].highlightWords : s.captionHighlightWords,
      })),
      story.epic,
      assets
    );

    const seoPack = buildMultiPlatformSeoPack({
      title: story.script.title || story.title,
      summary: story.summary,
      epic: story.epic,
      pillar: story.pillar,
      sourceType: story.sourceType,
      sourceRef: story.sourceRef,
      characters: story.characters,
      hookLine: story.script.hooks?.[hookIdx]?.spokenLine,
      ctaLoopLine: story.script.ctaLoopLine,
      hashtags: story.script.hashtags,
    });

    const blueprint: MBScriptBlueprint = {
      ...story.script,
      themeId,
      hookMood: parsed.data.hookMood || story.defaultHookMood,
      selectedHookIndex: hookIdx,
      seoTitle: story.script.seoTitle || seoPack.seoTitle,
      seoDescription: story.script.seoDescription || seoPack.seoDescription,
      hashtags: story.script.hashtags?.length ? story.script.hashtags : seoPack.hashtags,
      youtubeTags: story.script.youtubeTags?.length ? story.script.youtubeTags : seoPack.youtubeTags,
      socialSeo: story.script.socialSeo || seoPack.socialSeo,
      scenes: matchedScenes,
    };

    const inserted = await db.get<{ id: number }>(
      `INSERT INTO mb_scripts (
         story_id, title, epic, pillar, hook_mood, selected_hook_index,
         duration_sec, theme_id, voice_provider, script_json, status
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?::jsonb, 'draft')
       RETURNING id`,
      story.id,
      blueprint.title,
      blueprint.epic,
      blueprint.pillar,
      blueprint.hookMood,
      blueprint.selectedHookIndex,
      blueprint.durationSec,
      blueprint.themeId,
      parsed.data.voiceProvider || brand.voiceProvider || 'edge_neural_madhur',
      JSON.stringify(blueprint)
    );

    const saved = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ?`, inserted!.id);
    res.status(201).json({ script: rowToScriptRecord(saved!) });
  });

  router.post('/scripts/generate', async (req, res) => {
    const schema = z.object({
      topic: z.string().min(4).max(300),
      epic: epicEnum.default('mahabharata'),
      pillar: pillarEnum.default('hidden_fact'),
      hookMood: hookMoodEnum.default('question'),
      durationSec: z.union([z.literal(45), z.literal(60), z.literal(90), z.literal(120)]).default(60),
      themeId: themeEnum.optional(),
      voiceProvider: voiceEnum.optional(),
      characters: z.array(z.string()).optional(),
      sourceHint: z.string().max(160).optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid script generation request.', details: parsed.error.flatten() });
      return;
    }

    try {
      const db = getAppDb();
      const brand = await getMbBrandMeta();
      const generated = await generateMbHinglishScriptWithGemini(parsed.data);
      const assets = await listMbVisualAssets(db);
      const matchedBlueprint: MBScriptBlueprint = {
        ...generated,
        scenes: applyVisualMatchingToScenes(generated.scenes, generated.epic, assets),
      };

      const inserted = await db.get<{ id: number }>(
        `INSERT INTO mb_scripts (
           title, epic, pillar, hook_mood, selected_hook_index,
           duration_sec, theme_id, voice_provider, script_json, status
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?::jsonb, 'draft')
         RETURNING id`,
        matchedBlueprint.title,
        matchedBlueprint.epic,
        matchedBlueprint.pillar,
        matchedBlueprint.hookMood,
        matchedBlueprint.selectedHookIndex,
        matchedBlueprint.durationSec,
        matchedBlueprint.themeId,
        parsed.data.voiceProvider || brand.voiceProvider || 'edge_neural_madhur',
        JSON.stringify(matchedBlueprint)
      );

      const saved = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ?`, inserted!.id);
      res.status(201).json({ script: rowToScriptRecord(saved!) });
    } catch (err) {
      const statusCode = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(statusCode).json({ error: err instanceof Error ? err.message : 'Script generation failed.' });
    }
  });

  router.patch('/scripts/:id', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const existingRow = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!existingRow) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    const existing = rowToScriptRecord(existingRow);

    const schema = z.object({
      title: z.string().min(2).max(200).optional(),
      selectedHookIndex: z.number().int().min(0).max(5).optional(),
      themeId: themeEnum.optional(),
      voiceProvider: voiceEnum.optional(),
      script: z.record(z.string(), z.unknown()).optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid script update.' });
      return;
    }

    let nextBlueprint: MBScriptBlueprint = parsed.data.script
      ? (parsed.data.script as unknown as MBScriptBlueprint)
      : { ...existing.script };

    const nextHookIndex = parsed.data.selectedHookIndex ?? nextBlueprint.selectedHookIndex ?? 0;
    const nextThemeId = parsed.data.themeId ?? nextBlueprint.themeId;

    // Sync hook 0 narration/caption cleanly if user switched hook selector
    if (
      parsed.data.selectedHookIndex !== undefined &&
      nextBlueprint.hooks?.[nextHookIndex] &&
      nextBlueprint.scenes?.[0]
    ) {
      const chosen = nextBlueprint.hooks[nextHookIndex];
      nextBlueprint = {
        ...nextBlueprint,
        selectedHookIndex: nextHookIndex,
        hookMood: chosen.mood,
        scenes: nextBlueprint.scenes.map((s, idx) =>
          idx === 0
            ? {
                ...s,
                narrationLine: chosen.spokenLine,
                onScreenCaption: chosen.onScreenText,
                captionHighlightWords: chosen.highlightWords,
                hookShift: true,
              }
            : s
        ),
      };
    }

    if (parsed.data.themeId) {
      nextBlueprint = {
        ...nextBlueprint,
        themeId: parsed.data.themeId,
        scenes: nextBlueprint.scenes.map((s) => ({ ...s, moodTheme: parsed.data.themeId! })),
      };
    }

    const nextTitle = parsed.data.title || nextBlueprint.title || existing.title;
    const nextVoice = parsed.data.voiceProvider || existing.voiceProvider;

    await db.run(
      `UPDATE mb_scripts
       SET title = ?, selected_hook_index = ?, hook_mood = ?, theme_id = ?, voice_provider = ?,
           script_json = ?::jsonb, updated_at = NOW()
       WHERE id = ?`,
      nextTitle,
      nextBlueprint.selectedHookIndex,
      nextBlueprint.hookMood,
      nextThemeId,
      nextVoice,
      JSON.stringify({ ...nextBlueprint, title: nextTitle, themeId: nextThemeId }),
      id
    );

    const updated = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ?`, id);
    res.json({ script: rowToScriptRecord(updated!) });
  });

  router.delete('/scripts/:id', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    await db.run(`DELETE FROM mb_scripts WHERE id = ?`, id);
    res.json({ ok: true });
  });

  // ---------------- LIVE SERVER-RENDERED SCENE FRAME PREVIEW ----------------
  router.get('/scripts/:id/scene/:index/preview.png', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const index = Number(req.params.index);
    const row = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!row) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    const scriptRec = rowToScriptRecord(row);
    const scene = scriptRec.script.scenes?.[index];
    if (!scene) {
      res.status(404).json({ error: 'Scene not found.' });
      return;
    }
    const brand = await getMbBrandMeta();
    const resolved =
      (scene.imageAssetId ? await resolveMbAssetDiskPath(db, scene.imageAssetId) : null) ||
      (scene.imageAssetKey ? await resolveMbAssetDiskPath(db, scene.imageAssetKey) : null);

    if (!resolved) {
      res.status(404).json({ error: 'Scene artwork missing.' });
      return;
    }

    try {
      const png = await renderMbSceneFramePng({
        scene,
        assetPath: resolved.filePath,
        epic: scriptRec.epic,
        pillar: scriptRec.pillar,
        themeId: scriptRec.themeId,
        sceneCount: scriptRec.script.scenes.length,
        language: scriptRec.script.language || 'hi',
        sourceType: scriptRec.script.sourceType,
        sourceRef: scriptRec.script.sourceRef,
        width: 540,
        height: 960,
        brandWordmark: brand.wordmark,
        brandHandle: brand.handle,
      });
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'no-store');
      res.send(png);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Preview render failed.' });
    }
  });

  // ---------------- CUSTOM VOICEOVER UPLOAD & AUDITION ----------------
  router.post('/scripts/:id/upload-voice', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const existingRow = await db.get<Record<string, unknown>>(`SELECT id, audio_path FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!existingRow) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }

    const schema = z.object({
      dataUrl: z.string().min(40).max(22_000_000),
      fileName: z.string().min(1).max(160).optional(),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid voiceover audio upload (max 15 MB).' });
      return;
    }

    const match = parsed.data.dataUrl.match(/^data:audio\/(mpeg|mp3|wav|x-wav|mp4|m4a|x-m4a|ogg|webm);base64,([A-Za-z0-9+/=\s]+)$/i);
    if (!match) {
      res.status(400).json({ error: 'Supported voiceover formats: MP3, WAV, M4A, OGG, or WebM audio.' });
      return;
    }
    const rawSubtype = match[1].toLowerCase();
    const ext =
      rawSubtype === 'mpeg' || rawSubtype === 'mp3'
        ? '.mp3'
        : rawSubtype.includes('wav')
          ? '.wav'
          : rawSubtype.includes('m4a') || rawSubtype === 'mp4'
            ? '.m4a'
            : rawSubtype === 'ogg'
              ? '.ogg'
              : '.webm';
    const buf = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
    if (buf.length < 1024 || buf.length > 16 * 1024 * 1024) {
      res.status(400).json({ error: 'Voiceover file must be between 1 KB and 15 MB.' });
      return;
    }

    const voiceDir = path.join(config.storageDir, 'mb_voices');
    fs.mkdirSync(voiceDir, { recursive: true });
    const safeName = `mb_voice_s${id}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}${ext}`;
    const outAbs = path.join(voiceDir, safeName);
    fs.writeFileSync(outAbs, buf);

    // Clean up previous custom voice if it was inside mb_voices
    const prev = existingRow.audio_path ? String(existingRow.audio_path) : '';
    if (prev && path.resolve(prev).startsWith(path.resolve(voiceDir) + path.sep) && fs.existsSync(prev)) {
      try { fs.unlinkSync(prev); } catch { /* ignore */ }
    }

    await db.run(`UPDATE mb_scripts SET audio_path = ?, updated_at = NOW() WHERE id = ?`, outAbs, id);
    const updated = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ?`, id);
    res.json({ script: rowToScriptRecord(updated!) });
  });

  router.delete('/scripts/:id/custom-voice', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const row = await db.get<{ audio_path: string | null }>(`SELECT audio_path FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!row) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    const voiceDir = path.resolve(config.storageDir, 'mb_voices');
    if (row.audio_path && path.resolve(row.audio_path).startsWith(voiceDir + path.sep) && fs.existsSync(row.audio_path)) {
      try { fs.unlinkSync(row.audio_path); } catch { /* ignore */ }
    }
    await db.run(`UPDATE mb_scripts SET audio_path = NULL, updated_at = NOW() WHERE id = ?`, id);
    const updated = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ?`, id);
    res.json({ script: rowToScriptRecord(updated!) });
  });

  router.post('/scripts/:id/preview-voice', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const row = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!row) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    const scriptRec = rowToScriptRecord(row);
    const bodySchema = z.object({
      voiceProvider: voiceEnum.optional(),
      narrationStyle: narrationStyleEnum.optional(),
      customStylePrompt: z.string().max(400).optional(),
    });
    const parsedBody = bodySchema.safeParse(req.body || {});
    const opts = parsedBody.success ? parsedBody.data : {};
    const voiceProvider = (opts.voiceProvider as MBVoiceId) || scriptRec.voiceProvider;
    const activeHook = scriptRec.script.hooks?.[scriptRec.selectedHookIndex] || scriptRec.script.hooks?.[0];
    const scene0 = scriptRec.script.scenes?.[0];
    const sampleText = (
      activeHook?.spokenDevanagari ||
      scene0?.narrationDevanagari ||
      activeHook?.spokenLine ||
      scene0?.narrationLine ||
      scriptRec.title
    ).trim();

    const tmpDir = path.join(config.temporaryDir, `mb_prev_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`);
    fs.mkdirSync(tmpDir, { recursive: true });
    try {
      const synth = await synthesizeMbSceneVoice({
        text: sampleText,
        preferredProvider: voiceProvider,
        role: 'hook',
        narrationStyle: opts.narrationStyle,
        customStylePrompt: opts.customStylePrompt,
        workDir: tmpDir,
        fileStem: 'preview',
      });
      const wavBuf = fs.readFileSync(synth.wavPath);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-Voice-Provider', synth.providerUsed);
      res.setHeader('X-Voice-Name', synth.voiceName);
      res.setHeader('X-Voice-Fallback', synth.fallbackUsed ? '1' : '0');
      res.setHeader('Cache-Control', 'no-store');
      res.send(wavBuf);
    } catch (err) {
      const statusCode = sanitizeHttpErrorStatus((err as Error & { statusCode?: number }).statusCode || 500);
      res.status(statusCode).json({ error: err instanceof Error ? err.message : 'Voice preview failed.' });
    } finally {
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* ignore */ }
    }
  });

  // ---------------- RENDER 9:16 MP4 VIDEO (QUEUED BACKGROUND WORKER + POLLING) ----------------
  router.post('/scripts/:id/render-video', async (req, res) => {
    const db = getAppDb();
    const id = Number(req.params.id);
    const row = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!row) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    const scriptRec = rowToScriptRecord(row);
    const bodySchema = z.object({
      voiceProvider: voiceEnum.optional(),
      narrationStyle: narrationStyleEnum.optional(),
      customStylePrompt: z.string().max(400).optional(),
      musicEnabled: z.boolean().optional(),
      musicVolume: z.number().min(0).max(1).optional(),
      sfxEnabled: z.boolean().optional(),
    });
    const parsedBody = bodySchema.safeParse(req.body || {});
    const opts = parsedBody.success ? parsedBody.data : {};
    const brand = await getMbBrandMeta();
    const customVoicePath = row.audio_path && fs.existsSync(String(row.audio_path)) ? String(row.audio_path) : null;
    const voiceProvider = opts.voiceProvider || scriptRec.voiceProvider;

    const jobId = `mb_vid_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const manifestJson = JSON.stringify({
      scriptId: id,
      title: scriptRec.script.title || scriptRec.title,
      epic: scriptRec.script.epic || scriptRec.epic,
      pillar: scriptRec.script.pillar || scriptRec.pillar,
      hookMood: scriptRec.script.hookMood || scriptRec.hookMood,
      voiceProvider,
      narrationStyle: opts.narrationStyle || 'epic_mystery',
      brandGroupId: brand.id ?? null,
    });

    await db.run(
      `INSERT INTO render_jobs (
         job_id, job_type, status, progress, format, theme, input_manifest,
         brand_group_id, generation_source, generation_reason, started_at
       ) VALUES (?, 'mb_rahasya_video', 'QUEUED', 2, 'vertical', ?, ?::jsonb, ?, 'mb_rahasya_studio', ?, NOW())`,
      jobId,
      scriptRec.script.themeId || scriptRec.themeId,
      manifestJson,
      brand.id ?? null,
      `MB Rahasya: ${scriptRec.title}`
    );

    void workerPool
      .runInLane('render', async () => {
        await renderMbRahasyaVideo(db, {
          jobId,
          scriptId: id,
          blueprint: scriptRec.script,
          voiceProvider,
          narrationStyle: opts.narrationStyle,
          customStylePrompt: opts.customStylePrompt,
          customVoicePath,
          musicEnabled: opts.musicEnabled,
          musicVolume: opts.musicVolume,
          sfxEnabled: opts.sfxEnabled,
          brandWordmark: brand.wordmark,
          brandHandle: brand.handle,
          brandGroupId: brand.id,
        });
      })
      .catch(async (err) => {
        try {
          await db.run(
            `UPDATE render_jobs
             SET status = 'FAILED',
                 error_message = COALESCE(error_message, ?),
                 completed_at = COALESCE(completed_at, NOW())
             WHERE job_id = ? AND status IN ('PENDING', 'QUEUED', 'RUNNING', 'RETRYING')`,
            (err instanceof Error ? err.message : 'Video rendering failed.').slice(0, 800),
            jobId
          );
        } catch {
          // ignore fallback status write
        }
      });

    res.status(202).json({
      queued: true,
      jobId,
      scriptId: id,
      status: 'QUEUED',
      progress: 2,
    });
  });

  router.get('/render-jobs/:jobId', async (req, res) => {
    const db = getAppDb();
    const jobId = String(req.params.jobId || '').trim();
    if (!/^[a-zA-Z0-9._-]+$/.test(jobId)) {
      res.status(400).json({ error: 'Invalid render job ID.' });
      return;
    }
    const row = await db.get<Record<string, unknown>>(
      `SELECT job_id, status, progress, error_message, validation_report, input_manifest, output_path
       FROM render_jobs
       WHERE job_id = ?
       LIMIT 1`,
      jobId
    );
    if (!row) {
      res.status(404).json({ error: 'Render job not found.' });
      return;
    }
    const manifest = parseJsonObject<Record<string, unknown>>(row.input_manifest, {});
    const report = parseJsonObject<Record<string, unknown> | null>(row.validation_report, null);
    const scriptId = Number(manifest.scriptId || 0);
    let script: MBScriptRecord | null = null;
    if (scriptId > 0) {
      const sRow = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, scriptId);
      if (sRow) script = rowToScriptRecord(sRow);
    }

    res.json({
      job: {
        jobId: String(row.job_id),
        status: String(row.status),
        progress: Number(row.progress || 0),
        errorMessage: row.error_message ? String(row.error_message) : null,
        report,
        scriptId: scriptId || null,
      },
      script,
    });
  });

  // ---------------- COVER THUMBNAIL JPG DOWNLOAD ----------------
  router.get('/render-jobs/:jobId/cover.jpg', async (req, res) => {
    const jobId = String(req.params.jobId || '').trim();
    if (!/^[a-zA-Z0-9._-]+$/.test(jobId)) {
      res.status(400).json({ error: 'Invalid render job ID.' });
      return;
    }
    const genDir = path.resolve(config.generatedDir);
    const coverAbs = path.resolve(genDir, `${jobId}_cover.jpg`);
    if (!coverAbs.startsWith(genDir + path.sep) || !fs.existsSync(coverAbs)) {
      res.status(404).json({ error: 'Cover thumbnail not found for this render job.' });
      return;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    if (req.query.download === '1' || req.query.download === 'true') {
      res.setHeader('Content-Disposition', `attachment; filename="${jobId}_cover.jpg"`);
    }
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.sendFile(coverAbs);
  });

  // ---------------- MULTI-PLATFORM SOCIAL STATUS & PUBLISH ----------------
  router.get('/social-status', async (_req, res) => {
    const db = getAppDb();
    const [profiles, publicAccounts] = await Promise.all([
      listSocialProfiles(db),
      listPublicSocialAccounts(db),
    ]);

    const appUrl = config.appUrl || '';
    const publicHttpsReady = Boolean(
      appUrl &&
        appUrl.startsWith('https://') &&
        !appUrl.includes('localhost') &&
        !appUrl.includes('127.0.0.1')
    );

    const platforms: SocialPlatform[] = ['youtube', 'instagram', 'facebook', 'twitter'];
    const statusList = platforms.map((platform) => {
      const activeProfile =
        profiles.find(
          (p) => p.platform === platform && p.isEnabled && p.configured && !p.isPausedByHealth && !p.policyPaused
        ) ||
        profiles.find((p) => p.platform === platform && p.configured) ||
        null;
      const pubAcc = publicAccounts.find((a) => a.platform === platform) || null;
      const configured = Boolean(activeProfile?.configured || pubAcc?.configured);
      const enabled = Boolean(activeProfile?.isEnabled || pubAcc?.isEnabled);
      const requiresPublicHttpsUrl = PLATFORM_POLICIES[platform].requiresPublicHttpsUrl;

      return {
        platform,
        configured,
        enabled,
        readyForLive: configured && (!requiresPublicHttpsUrl || publicHttpsReady),
        source: activeProfile ? 'profile' : pubAcc?.source || 'none',
        accountId: activeProfile?.id ?? null,
        accountLabel: activeProfile?.accountLabel || pubAcc?.accountLabel || `${platform.toUpperCase()} Channel`,
        handle: activeProfile?.handle || pubAcc?.maskedHint || '',
        requiresPublicHttpsUrl,
        publicUrlReady: !requiresPublicHttpsUrl || publicHttpsReady,
      };
    });

    res.json({
      appUrl,
      publicHttpsReady,
      platforms: statusList,
    });
  });

  router.post('/scripts/:id/publish', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid script ID.' });
      return;
    }

    const platformOverrideSchema = z
      .object({
        title: z.string().max(200).optional(),
        caption: z.string().max(5000).optional(),
        hashtags: z.string().max(600).optional(),
        tags: z.array(z.string().max(60)).max(20).optional(),
      })
      .optional();

    const bodySchema = z.object({
      platforms: z.array(z.enum(['youtube', 'instagram', 'facebook', 'twitter'])).min(1).max(4),
      mode: z.enum(['dry_run', 'queue', 'publish_now']).default('dry_run'),
      overrides: z
        .object({
          youtube: platformOverrideSchema,
          instagram: platformOverrideSchema,
          facebook: platformOverrideSchema,
          twitter: platformOverrideSchema,
        })
        .optional(),
    });

    const parsed = bodySchema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid publish request.', details: parsed.error.flatten() });
      return;
    }

    const db = getAppDb();
    const row = await db.get<Record<string, unknown>>(`SELECT * FROM mb_scripts WHERE id = ? LIMIT 1`, id);
    if (!row) {
      res.status(404).json({ error: 'Script not found.' });
      return;
    }
    const scriptRec = rowToScriptRecord(row);
    const bp = scriptRec.script;

    const fallbackPack = buildMultiPlatformSeoPack({
      title: bp.title || scriptRec.title,
      summary: bp.seoDescription || bp.hooks?.[scriptRec.selectedHookIndex]?.spokenLine || scriptRec.title,
      epic: scriptRec.epic,
      pillar: scriptRec.pillar,
      sourceType: bp.sourceType,
      sourceRef: bp.sourceRef,
      characters: bp.characters,
      hookLine: bp.hooks?.[scriptRec.selectedHookIndex]?.spokenLine,
      ctaLoopLine: bp.ctaLoopLine,
      hashtags: bp.hashtags,
    });
    const seo = bp.socialSeo || fallbackPack.socialSeo;

    const mp4Path =
      row.video_path && fs.existsSync(String(row.video_path))
        ? String(row.video_path)
        : scriptRec.renderJobId && /^[a-zA-Z0-9._-]+$/.test(scriptRec.renderJobId)
          ? path.join(config.generatedDir, `${scriptRec.renderJobId}.mp4`)
          : '';
    const mp4Ready = Boolean(mp4Path && fs.existsSync(mp4Path));

    if (parsed.data.mode !== 'dry_run' && (!mp4Ready || !scriptRec.renderJobId)) {
      res.status(400).json({ error: 'Render the 9:16 MP4 video first before queueing or publishing.' });
      return;
    }

    const [profiles, publicAccounts, brand] = await Promise.all([
      listSocialProfiles(db),
      listPublicSocialAccounts(db),
      getMbBrandMeta(),
    ]);
    const auto = await getAutopilotConfig(db);
    const { dateIst } = getNowIstParts();
    const appUrl = config.appUrl || '';
    const publicHttpsReady = Boolean(
      appUrl &&
        appUrl.startsWith('https://') &&
        !appUrl.includes('localhost') &&
        !appUrl.includes('127.0.0.1')
    );

    const results: Array<{
      platform: SocialPlatform;
      ok: boolean;
      mode: 'dry_run' | 'queue' | 'publish_now';
      status: string;
      message: string;
      title?: string;
      formattedText?: string;
      hashtagsUsed?: string[];
      youtubeTags?: string[];
      remotePostId?: string | null;
      remoteUrl?: string | null;
      queueId?: number | null;
    }> = [];

    for (const platform of Array.from(new Set(parsed.data.platforms))) {
      const ov = parsed.data.overrides?.[platform];
      let rawTitle = bp.seoTitle || scriptRec.title;
      let rawBody = bp.seoDescription || scriptRec.title;
      let rawHashtags = (bp.hashtags || []).join(' ');
      let rawYtTags = bp.youtubeTags || seo.youtube.tags || [];

      if (platform === 'youtube') {
        rawTitle = formatYouTubeShortsTitle(ov?.title || seo.youtube.title || rawTitle, true);
        rawBody = stripAnyDisclaimer(ov?.caption || seo.youtube.description || rawBody);
        rawHashtags = ov?.hashtags || seo.youtube.hashtags.join(' ') || rawHashtags;
        rawYtTags = ov?.tags?.length ? ov.tags : seo.youtube.tags;
      } else if (platform === 'instagram') {
        rawTitle = bp.seoTitle || scriptRec.title;
        rawBody = stripAnyDisclaimer(ov?.caption || seo.instagram.caption || rawBody);
        rawHashtags = ov?.hashtags || seo.instagram.hashtags.join(' ') || rawHashtags;
      } else if (platform === 'facebook') {
        rawTitle = ov?.title || seo.facebook.title || rawTitle;
        rawBody = stripAnyDisclaimer(ov?.caption || seo.facebook.description || rawBody);
        rawHashtags = ov?.hashtags || seo.facebook.hashtags.join(' ') || rawHashtags;
      } else if (platform === 'twitter') {
        rawTitle = bp.seoTitle || scriptRec.title;
        rawBody = stripAnyDisclaimer(ov?.caption || seo.twitter.text || rawBody);
        rawHashtags = ov?.hashtags || seo.twitter.hashtags.join(' ') || rawHashtags;
      }

      const formatted = formatCompliantPostCopy({
        platform,
        caption: rawBody,
        hashtags: rawHashtags,
        disclaimerVariant: 'mythology',
      });

      const activeProfile =
        profiles.find(
          (p) => p.platform === platform && p.isEnabled && p.configured && !p.isPausedByHealth && !p.policyPaused
        ) ||
        profiles.find((p) => p.platform === platform && p.configured) ||
        null;
      const resolvedCreds = await resolvePlatformCredentials(db, platform);
      const pubAcc = publicAccounts.find((a) => a.platform === platform);
      const hasAnyCreds = Boolean(activeProfile?.configured || resolvedCreds.creds || pubAcc?.configured);

      if (parsed.data.mode === 'dry_run') {
        const missingHttps = PLATFORM_POLICIES[platform].requiresPublicHttpsUrl && !publicHttpsReady;
        const warnings: string[] = [];
        if (!mp4Ready) warnings.push('MP4 not rendered yet');
        if (!hasAnyCreds) warnings.push('Credentials not connected');
        if (missingHttps) warnings.push('Instagram Reels requires a public HTTPS APP_URL');

        results.push({
          platform,
          ok: mp4Ready && hasAnyCreds && !missingHttps,
          mode: 'dry_run',
          status: warnings.length === 0 ? 'READY' : 'NEEDS_SETUP',
          message:
            warnings.length === 0
              ? `Ready (${formatted.text.length}/${PLATFORM_POLICIES[platform].maxCaptionLength} chars · ${formatted.hashtagsUsed.length} tags)`
              : warnings.join(' · '),
          title: rawTitle,
          formattedText: formatted.text,
          hashtagsUsed: formatted.hashtagsUsed,
          youtubeTags: platform === 'youtube' ? rawYtTags : undefined,
        });
        continue;
      }

      if (!hasAnyCreds) {
        results.push({
          platform,
          ok: false,
          mode: parsed.data.mode,
          status: 'NOT_CONFIGURED',
          message: `Connect ${platform.toUpperCase()} credentials in Social Accounts or Test Posting first.`,
        });
        continue;
      }

      if (PLATFORM_POLICIES[platform].requiresPublicHttpsUrl && !publicHttpsReady) {
        results.push({
          platform,
          ok: false,
          mode: parsed.data.mode,
          status: 'NEEDS_PUBLIC_URL',
          message: 'Instagram Reels API requires a public HTTPS APP_URL so Meta servers can pull the MP4.',
        });
        continue;
      }

      // If user has a configured profile row in social_account_profiles, enqueue into social_publish_queue
      if (activeProfile) {
        const contentHash = crypto
          .createHash('sha256')
          .update(`mb:${id}:${scriptRec.renderJobId}:${platform}:${activeProfile.id}:${dateIst}`)
          .digest('hex')
          .slice(0, 24);
        const idempotencyKey = `mb_${id}_${activeProfile.id}_${platform}_${dateIst}`;

        const dayRow = await db.get<{ c: number }>(
          `SELECT COUNT(*) AS c FROM social_publish_queue WHERE account_id = ? AND scheduled_date_ist = ?`,
          activeProfile.id,
          dateIst
        );
        const dayQueued = Number(dayRow?.c || 0);
        const slot = computeStaggeredIstSlot({
          dateIst,
          windowStartIst: activeProfile.windowStartIst || auto.windowStartIst,
          windowEndIst: activeProfile.windowEndIst || auto.windowEndIst,
          slotIndex: dayQueued,
          totalSlots: Math.max(1, activeProfile.dailyCap),
          minIntervalMinutes: activeProfile.minIntervalMinutes,
          jitterMinutes: activeProfile.jitterMinutes,
          seedKey: idempotencyKey,
        });

        let queueId: number | null = null;
        try {
          const inserted = await db.get<{ id: number }>(
            `INSERT INTO social_publish_queue (
               job_id, account_id, brand_group_id, platform, content_type, zodiac_or_number,
               title, caption, hashtags, media_path, media_type, media_paths_json, format,
               language_scope, content_hash, approval_status, dry_run,
               scheduled_date_ist, scheduled_for_utc, idempotency_key, status
             ) VALUES (?, ?, ?, ?, 'knowledge', ?, ?, ?, ?, ?, 'video', ?, 'vertical', 'hi', ?, 'approved', ?, ?, ?, ?, 'SCHEDULED')
             RETURNING id`,
            scriptRec.renderJobId!,
            activeProfile.id,
            brand.id ?? activeProfile.brandGroupId ?? null,
            platform,
            scriptRec.epic,
            rawTitle,
            rawBody,
            rawHashtags,
            mp4Path,
            JSON.stringify([mp4Path]),
            contentHash,
            parsed.data.mode === 'publish_now' ? false : Boolean(auto.dryRun),
            dateIst,
            slot.utcIso,
            idempotencyKey
          );
          queueId = inserted ? Number(inserted.id) : null;
        } catch (err) {
          if (isUniqueConstraintError(err)) {
            const existingQ = await db.get<{ id: number; status: string; remote_url: string | null }>(
              `SELECT id, status, remote_url FROM social_publish_queue WHERE idempotency_key = ? LIMIT 1`,
              idempotencyKey
            );
            queueId = existingQ ? Number(existingQ.id) : null;
            if (existingQ?.status === 'PUBLISHED') {
              results.push({
                platform,
                ok: true,
                mode: parsed.data.mode,
                status: 'PUBLISHED',
                message: 'Already published today.',
                remoteUrl: existingQ.remote_url,
                queueId,
              });
              continue;
            }
          } else {
            throw err;
          }
        }

        if (parsed.data.mode === 'queue' || !queueId) {
          results.push({
            platform,
            ok: Boolean(queueId),
            mode: 'queue',
            status: 'SCHEDULED',
            message: `Queued for ${activeProfile.accountLabel} at ${slot.istTime} IST`,
            title: rawTitle,
            queueId,
          });
          continue;
        }

        try {
          const pubOut = await publishSocialQueueItemNow(db, queueId);
          results.push({
            platform,
            ok: pubOut.ok,
            mode: 'publish_now',
            status: pubOut.status,
            message: pubOut.errorMessage || (pubOut.ok ? 'Published successfully!' : `Ended with status ${pubOut.status}`),
            title: rawTitle,
            remoteUrl: pubOut.remoteUrl,
            queueId,
          });
        } catch (err) {
          results.push({
            platform,
            ok: false,
            mode: 'publish_now',
            status: 'FAILED',
            message: err instanceof Error ? err.message : 'Publish failed.',
            queueId,
          });
        }
        continue;
      }

      // Direct upload fallback when credentials exist in social_accounts / environment variables without a profile row
      if (parsed.data.mode === 'queue') {
        const directContentHash = crypto
          .createHash('sha256')
          .update(`mb-direct:${id}:${scriptRec.renderJobId}:${platform}:${dateIst}`)
          .digest('hex')
          .slice(0, 24);
        const directIdemp = `mb_direct_${id}_${platform}_${dateIst}`;
        try {
          const inserted = await db.get<{ id: number }>(
            `INSERT INTO social_publish_queue (
               job_id, account_id, brand_group_id, platform, content_type, zodiac_or_number,
               title, caption, hashtags, media_path, media_type, media_paths_json, format,
               language_scope, content_hash, approval_status, dry_run,
               scheduled_date_ist, scheduled_for_utc, idempotency_key, status
             ) VALUES (?, NULL, ?, ?, 'knowledge', ?, ?, ?, ?, ?, 'video', ?, 'vertical', 'hi', ?, 'approved', ?, ?, ?, ?, 'SCHEDULED')
             RETURNING id`,
            scriptRec.renderJobId!,
            brand.id ?? null,
            platform,
            scriptRec.epic,
            rawTitle,
            rawBody,
            rawHashtags,
            mp4Path,
            JSON.stringify([mp4Path]),
            directContentHash,
            Boolean(auto.dryRun),
            dateIst,
            new Date(Date.now() + 5 * 60 * 1000).toISOString(),
            directIdemp
          );
          results.push({
            platform,
            ok: Boolean(inserted?.id),
            mode: 'queue',
            status: 'SCHEDULED',
            message: `Queued in queue table (#${inserted?.id}). Add a Social Account Profile for automated staggered workers.`,
            queueId: inserted ? Number(inserted.id) : null,
          });
        } catch (err) {
          results.push({
            platform,
            ok: false,
            mode: 'queue',
            status: 'FAILED',
            message: err instanceof Error ? err.message : 'Queue insert failed.',
          });
        }
        continue;
      }

      try {
        const directRes = await publishVideoToPlatform(db, {
          platform,
          jobId: scriptRec.renderJobId!,
          title: rawTitle,
          caption: rawBody,
          hashtags: rawHashtags,
          mediaPath: mp4Path,
          format: 'vertical',
          disclaimerVariant: 'mythology',
          youtubeTags: platform === 'youtube' ? rawYtTags : undefined,
          youtubeCategoryId: '27',
          defaultLanguage: 'hi',
        });
        results.push({
          platform,
          ok: true,
          mode: 'publish_now',
          status: 'PUBLISHED',
          message: 'Published directly to platform!',
          title: rawTitle,
          remotePostId: directRes.remotePostId,
          remoteUrl: directRes.remoteUrl,
        });
      } catch (err) {
        results.push({
          platform,
          ok: false,
          mode: 'publish_now',
          status: 'FAILED',
          message: err instanceof Error ? err.message : 'Direct publish failed.',
        });
      }
    }

    res.json({
      scriptId: id,
      renderJobId: scriptRec.renderJobId,
      mode: parsed.data.mode,
      results,
    });
  });

  // ---------------- DESIGNS CATALOG (36 MB RAHASYA DESIGNS) ----------------
  router.get('/designs', async (req, res) => {
    const db = getAppDb();
    const epic = typeof req.query.epic === 'string' ? req.query.epic : 'all';
    const rows = await db.all<{
      design_key: string;
      template_id: string;
      display_name: string;
      deity_key: string;
      is_light_theme: boolean;
      is_active: boolean;
    }>(`SELECT design_key, template_id, display_name, deity_key, is_light_theme, is_active FROM brand_designs WHERE template_id LIKE 'mb_%' ORDER BY design_key ASC`);

    const metaMap = new Map(MB_DESIGN_CATALOG.map((d) => [d.templateId, d]));
    let designs = rows.map((r) => {
      const meta = metaMap.get(r.template_id);
      return {
        designKey: r.design_key,
        templateId: r.template_id,
        displayName: r.display_name,
        epic: (meta?.epic || r.deity_key || 'mahabharata') as MBEpic,
        themeId: (meta?.themeId || 'kurukshetra_ember') as MBMoodThemeId,
        layoutStyle: meta?.layoutStyle || 'full_bleed_cinematic',
        preferredCharacters: meta?.preferredCharacters || ['krishna', 'arjun'],
        description: meta?.description || '',
        isLightTheme: Boolean(r.is_light_theme),
        isActive: Boolean(r.is_active),
      };
    });
    if (epic !== 'all') designs = designs.filter((d) => d.epic === epic);
    res.json({ designs });
  });

  router.patch('/designs/:templateId/toggle', async (req, res) => {
    const db = getAppDb();
    const templateId = req.params.templateId;
    const isActive = Boolean(req.body?.isActive);
    await db.run(
      `UPDATE brand_designs SET is_active = ?, updated_at = NOW() WHERE template_id = ?`,
      isActive,
      templateId
    );
    res.json({ ok: true, templateId, isActive });
  });

  // ---------------- HINDI HOOKS BANK (60+ MB RAHASYA HOOKS) ----------------
  router.get('/hooks', async (req, res) => {
    const db = getAppDb();
    const mood = typeof req.query.mood === 'string' ? req.query.mood : 'all';
    const epic = typeof req.query.epic === 'string' ? req.query.epic : 'all';
    const rows = await db.all<{
      id: number;
      phrase_key: string;
      category: string;
      sentiment: string;
      text: string;
      tags: unknown;
      is_active: boolean;
    }>(`SELECT id, phrase_key, category, sentiment, text, tags, is_active FROM phrases WHERE phrase_key LIKE 'MB_%' ORDER BY id DESC`);

    let hooks = rows.map((r) => {
      const tags = parseJsonArray(r.tags);
      const moodKey = r.category.replace('mb_hook_', '') || tags[1] || 'question';
      const epicKey = tags[0] || 'mahabharata';
      return {
        id: Number(r.id),
        phraseKey: r.phrase_key,
        mood: moodKey as MBHookMood,
        epic: epicKey as MBEpic,
        text: r.text,
        isActive: Boolean(r.is_active),
      };
    });
    if (mood !== 'all') hooks = hooks.filter((h) => h.mood === mood);
    if (epic !== 'all') hooks = hooks.filter((h) => h.epic === epic);
    res.json({ hooks });
  });

  router.post('/hooks', async (req, res) => {
    const schema = z.object({
      text: z.string().min(8).max(400),
      epic: epicEnum.default('mahabharata'),
      mood: hookMoodEnum.default('question'),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Hook text must be at least 8 characters.' });
      return;
    }
    const db = getAppDb();
    const brand = await getMbBrandMeta();
    const phraseKey = `MB_CUSTOM_${Date.now()}_${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const sentiment =
      parsed.data.mood === 'strange'
        ? 'cautious'
        : parsed.data.mood === 'question' || parsed.data.mood === 'twist'
          ? 'neutral'
          : 'positive';
    const inserted = await db.get<{ id: number }>(
      `INSERT INTO phrases (
         phrase_key, language, category, sentiment, text, tags, cooldown_days, is_active, brand_group_id
       ) VALUES (?, 'hi', ?, ?, ?, ?::jsonb, 14, TRUE, ?)
       RETURNING id`,
      phraseKey,
      `mb_hook_${parsed.data.mood}`,
      sentiment,
      parsed.data.text.trim(),
      JSON.stringify([parsed.data.epic, parsed.data.mood, 'mb_rahasya', 'hindi']),
      brand.id
    );
    res.status(201).json({
      hook: {
        id: Number(inserted!.id),
        phraseKey,
        epic: parsed.data.epic,
        mood: parsed.data.mood,
        text: parsed.data.text.trim(),
        isActive: true,
      },
    });
  });

  router.delete('/hooks/:id', async (req, res) => {
    const db = getAppDb();
    await db.run(`DELETE FROM phrases WHERE id = ? AND phrase_key LIKE 'MB_%'`, Number(req.params.id));
    res.json({ ok: true });
  });

  // ---------------- MB RAHASYA CAROUSELS & SINGLE IMAGES ----------------
  router.get('/carousels', async (_req, res) => {
    const db = getAppDb();
    const rows = await db.all<Record<string, unknown>>(
      `SELECT deck_key, media_type, sign_or_number, format, template_theme, title, caption, hashtags, slide_count, created_at
       FROM image_carousels WHERE deck_key LIKE 'mb_%' ORDER BY created_at DESC LIMIT 20`
    );
    res.json({
      carousels: rows.map((r) => ({
        deckKey: String(r.deck_key),
        mediaType: String(r.media_type),
        epic: String(r.sign_or_number),
        format: String(r.format),
        themeId: String(r.template_theme),
        title: String(r.title),
        caption: String(r.caption || ''),
        hashtags: String(r.hashtags || ''),
        slideCount: Number(r.slide_count || 1),
        createdAt: String(r.created_at || ''),
      })),
    });
  });

  router.post('/carousels/generate', async (req, res) => {
    const schema = z.object({
      storyId: z.number().int().positive().optional(),
      epic: epicEnum.optional(),
      hookMood: hookMoodEnum.optional(),
      themeId: themeEnum.optional(),
      format: z.enum(['4:5', '1:1', '16:9']).default('4:5'),
      singleImage: z.boolean().default(false),
    });
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid carousel parameters.' });
      return;
    }
    try {
      const db = getAppDb();
      const brand = await getMbBrandMeta();
      const deck = await generateMbCarouselDeck(db, {
        ...parsed.data,
        brandGroupId: brand.id,
      });
      res.status(201).json({ deck });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Carousel generation failed.' });
    }
  });

  return router;
}
