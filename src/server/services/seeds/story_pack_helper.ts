import type { CuratedStorySeed } from '../mb_story_seed';
import type {
  MBEpic,
  MBHookMood,
  MBMoodThemeId,
  MBPillar,
  MBSceneBeat,
  MBSourceType,
} from '../../../shared/mbRahasyaTypes';

/**
 * Compact tuple format for authoring verified, pure Devanagari Hindi stories cleanly at scale.
 * [key, epic, pillar, src, ref, title, summary, chars, mood, theme, hooks, cta, tags, scenes]
 * where each hook is [mood, spoken, caption, hl]
 * and each scene is [role, label, sec, narr, cap, hl, chars, focus]
 */
export type CompactHookTuple = [MBHookMood, string, string, string[]];
export type CompactSceneTuple = [
  MBSceneBeat['role'],
  string,
  number,
  string,
  string,
  string[],
  string[],
  string,
];

export type CompactStoryTuple = [
  string,
  MBEpic,
  MBPillar,
  MBSourceType,
  string,
  string,
  string,
  string[],
  MBHookMood,
  MBMoodThemeId,
  [CompactHookTuple, CompactHookTuple, CompactHookTuple],
  string,
  string[],
  CompactSceneTuple[],
];

const HOOK_LABELS: Record<MBHookMood, string> = {
  strange: 'Strange Hook',
  question: 'Question Hook',
  emotional: 'Emotional Hook',
  enthusiastic: 'Enthusiastic Hook',
  twist: 'Plot Twist Hook',
  connection: 'Epic Connection',
};

const ROLE_PRESETS: Record<
  MBSceneBeat['role'],
  {
    shot: MBSceneBeat['shotType'];
    motion: MBSceneBeat['cameraMotion'];
    trans: MBSceneBeat['transition'];
    crop: MBSceneBeat['cropPreset'];
    hookShift: boolean;
  }
> = {
  hook: { shot: 'hero_portrait', motion: 'zoom_in_punch', trans: 'fadeblack', crop: 'closeup_top', hookShift: true },
  setup: { shot: 'establishing_wide', motion: 'slow_push', trans: 'smoothleft', crop: 'full', hookShift: false },
  mystery: { shot: 'dramatic_closeup', motion: 'pan_right', trans: 'fade', crop: 'closeup_center', hookShift: true },
  twist: { shot: 'duo_confrontation', motion: 'zoom_in_punch', trans: 'fadeblack', crop: 'closeup_left', hookShift: true },
  reveal: { shot: 'divine_reveal', motion: 'pull_out_reveal', trans: 'fadeblack', crop: 'full', hookShift: true },
  cta: { shot: 'establishing_wide', motion: 'drift_up', trans: 'fade', crop: 'pan_frame_right', hookShift: false },
};

const MOTION_ROTATION: MBSceneBeat['cameraMotion'][] = [
  'zoom_in_punch',
  'slow_push',
  'pan_right',
  'pull_out_reveal',
  'pan_left',
  'drift_up',
];

const CROP_ROTATION: MBSceneBeat['cropPreset'][] = [
  'closeup_top',
  'full',
  'closeup_center',
  'pan_frame_left',
  'closeup_right',
  'pan_frame_right',
];

export function expandStoryPack(rows: CompactStoryTuple[]): CuratedStorySeed[] {
  return rows.map(([key, epic, pillar, src, ref, title, summary, chars, mood, theme, hooks, cta, tags, scenes]) => ({
    storyKey: key,
    epic,
    pillar,
    sourceType: src,
    sourceRef: ref,
    title,
    summary,
    characters: chars,
    defaultHookMood: mood,
    defaultTheme: theme,
    hooks: hooks.map(([hm, spoken, caption, hl]) => ({
      mood: hm,
      label: HOOK_LABELS[hm] || 'Hook',
      spokenLine: spoken,
      onScreenText: caption,
      highlightWords: hl,
    })),
    ctaLoopLine: cta,
    hashtags: tags,
    scenes: scenes.map(([role, label, sec, narr, cap, hl, scChars, focus], idx) => {
      const p = ROLE_PRESETS[role] || ROLE_PRESETS.setup;
      const altMotion = idx === 0 ? p.motion : MOTION_ROTATION[(idx + key.length) % MOTION_ROTATION.length];
      const altCrop = idx === 0 ? p.crop : CROP_ROTATION[(idx + key.length) % CROP_ROTATION.length];
      return {
        label,
        role,
        hookShift: p.hookShift,
        durationSec: sec,
        narrationLine: narr,
        onScreenCaption: cap,
        captionHighlightWords: hl,
        characters: scChars,
        shotType: p.shot,
        cameraMotion: altMotion,
        transition: p.trans,
        moodTheme: theme,
        cropPreset: altCrop,
        visualFocus: focus,
      };
    }),
  }));
}
