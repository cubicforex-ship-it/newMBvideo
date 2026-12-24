import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import {
  MB_CHARACTER_BIBLE,
  MB_DURATION_TARGETS,
  MB_MOOD_THEME_LIST,
  applyVisualMatchingToScenes,
  buildCandidateVideoFileNames,
  buildMultiPlatformSeoPack,
  defaultStudioRightTab,
  extractCharactersFromText,
  formatSourceBadgeHi,
  formatYouTubeShortsTitle,
  hasRenderableVideo,
  matchAssetForScene,
  splitCaptionIntoBeats,
  type MBSceneBeat,
  type MBVisualAssetRecord,
} from './mbRahasyaTypes';
import {
  MYTHOLOGY_FULL_DESCRIPTION_DISCLAIMER_TEXT,
  MYTHOLOGY_MEDIA_BOTTOM_NOTE_TEXT,
  appendFullDisclaimer,
} from './legalDisclaimer';
import { CURATED_MB_STORIES } from '../server/services/mb_story_seed';

const MOCK_ASSETS: MBVisualAssetRecord[] = [
  {
    id: 1,
    assetKey: 'mb_builtin_krishna_arjun',
    title: 'Krishna & Arjun Chariot',
    epic: 'mahabharata',
    characters: ['krishna', 'arjun'],
    moodTags: ['kurukshetra_ember', 'dwarka_sapphire'],
    shotType: 'duo_confrontation',
    source: 'builtin',
    mimeType: 'image/jpeg',
    width: 1080,
    height: 1920,
    imageUrl: '/api/v1/mb/assets/1/image',
    createdAt: '',
  },
  {
    id: 2,
    assetKey: 'mb_builtin_krishna_portrait',
    title: 'Lord Krishna Portrait',
    epic: 'mahabharata',
    characters: ['krishna'],
    moodTags: ['dwarka_sapphire'],
    shotType: 'hero_portrait',
    source: 'builtin',
    mimeType: 'image/jpeg',
    width: 1080,
    height: 1920,
    imageUrl: '/api/v1/mb/assets/2/image',
    createdAt: '',
  },
  {
    id: 3,
    assetKey: 'mb_builtin_arjun_warrior',
    title: 'Arjun Gandiva',
    epic: 'mahabharata',
    characters: ['arjun'],
    moodTags: ['kurukshetra_ember'],
    shotType: 'action_midshot',
    source: 'builtin',
    mimeType: 'image/jpeg',
    width: 1080,
    height: 1920,
    imageUrl: '/api/v1/mb/assets/3/image',
    createdAt: '',
  },
  {
    id: 4,
    assetKey: 'mb_builtin_karna_surya',
    title: 'Karna Suryaputra',
    epic: 'mahabharata',
    characters: ['karna', 'surya'],
    moodTags: ['kurukshetra_ember'],
    shotType: 'hero_portrait',
    source: 'builtin',
    mimeType: 'image/jpeg',
    width: 1080,
    height: 1920,
    imageUrl: '/api/v1/mb/assets/4/image',
    createdAt: '',
  },
  {
    id: 5,
    assetKey: 'mb_builtin_hanuman_epic',
    title: 'Hanuman Lanka',
    epic: 'ramayana',
    characters: ['hanuman'],
    moodTags: ['lanka_obsidian'],
    shotType: 'divine_reveal',
    source: 'builtin',
    mimeType: 'image/jpeg',
    width: 1080,
    height: 1920,
    imageUrl: '/api/v1/mb/assets/5/image',
    createdAt: '',
  },
  {
    id: 6,
    assetKey: 'mb_builtin_ram_ayodhya',
    title: 'Lord Ram Dandaka',
    epic: 'ramayana',
    characters: ['ram'],
    moodTags: ['ayodhya_dawn'],
    shotType: 'establishing_wide',
    source: 'builtin',
    mimeType: 'image/jpeg',
    width: 1080,
    height: 1920,
    imageUrl: '/api/v1/mb/assets/6/image',
    createdAt: '',
  },
];

test('all built-in MB Rahasya cinematic paintings and deity images exist on disk', () => {
  const imgDir = path.resolve(process.cwd(), 'src/assets/images');
  const files = fs.readdirSync(imgDir);
  const prefixes = [
    'mb_barbarika_hilltop_',
    'mb_barbarika_arrows_',
    'mb_krishna_peepal_',
    'mb_krishna_chakra_',
    'mb_shakti_vision_',
    'mb_khatu_temple_',
    'mb_krishna_arjun_',
    'mb_krishna_portrait_',
    'mb_arjun_warrior_',
    'mb_karna_surya_',
    'mb_hanuman_epic_',
    'mb_ram_ayodhya_',
    'mb_bhishma_arrows_',
    'mb_abhimanyu_chakravyuha_',
    'mb_draupadi_fire_',
    'mb_ravana_lanka_',
    'mb_ashwatthama_night_',
    'mb_lakshman_rekha_',
    'deity_shera_wali_mata_',
    'deity_hanuman_ji_',
    'deity_vishnu_ji_',
    'deity_brahma_ji_',
    'deity_laxmi_mata_',
    'mb_shiva_kailash_',
    'mb_bhima_gada_',
    'mb_yudhishthira_dharma_',
    'mb_drona_acharya_',
    'mb_shakuni_dice_',
    'mb_parashuram_axe_',
    'mb_duryodhana_throne_',
    'mb_sita_ashoka_',
    'mb_kunti_dawn_',
    'mb_vibhishan_lanka_',
    'mb_vyasa_sage_',
    'mb_vidura_sabha_',
    'vedic_ganesh_centerpiece_',
  ];
  assert.equal(prefixes.length, 36, 'Expected 36 built-in paintings');
  for (const prefix of prefixes) {
    assert.ok(
      files.some((f) => f.startsWith(prefix) && f.endsWith('.jpg')),
      `Missing built-in painting for prefix: ${prefix}`
    );
  }
});

test('Krishna & Arjun scenes never leak unrelated characters like Hanuman, Karna, or Ram', () => {
  const matchDuo = matchAssetForScene(
    {
      characters: ['krishna', 'arjun'],
      epic: 'mahabharata',
      moodTheme: 'kurukshetra_ember',
      shotType: 'duo_confrontation',
      sceneIndex: 0,
    },
    MOCK_ASSETS
  );
  assert.ok(matchDuo);
  assert.equal(matchDuo.asset.assetKey, 'mb_builtin_krishna_arjun');

  const matchKrishna = matchAssetForScene(
    {
      characters: ['krishna'],
      epic: 'mahabharata',
      moodTheme: 'dwarka_sapphire',
      shotType: 'hero_portrait',
      sceneIndex: 1,
      previousAssetKey: matchDuo.asset.assetKey,
    },
    MOCK_ASSETS
  );
  assert.ok(matchKrishna);
  assert.equal(matchKrishna.asset.assetKey, 'mb_builtin_krishna_portrait');

  const matchArjun = matchAssetForScene(
    {
      characters: ['arjun'],
      epic: 'mahabharata',
      moodTheme: 'kurukshetra_ember',
      shotType: 'action_midshot',
      sceneIndex: 2,
      previousAssetKey: matchKrishna.asset.assetKey,
    },
    MOCK_ASSETS
  );
  assert.ok(matchArjun);
  assert.equal(matchArjun.asset.assetKey, 'mb_builtin_arjun_warrior');
});

test('consecutive scenes using the same character always shift image or crop preset', () => {
  const scenes: MBSceneBeat[] = [0, 1, 2, 3].map((idx) => ({
    sceneIndex: idx,
    label: `Beat ${idx + 1}`,
    role: idx === 0 ? 'hook' : 'setup',
    hookShift: idx % 2 === 0,
    durationSec: 8,
    narrationLine: 'Karna ne kavach kyun daan kiya?',
    onScreenCaption: 'Karna ka balidaan',
    captionHighlightWords: ['Karna'],
    characters: ['karna'],
    shotType: 'hero_portrait',
    cameraMotion: 'slow_push',
    transition: 'fade',
    moodTheme: 'kurukshetra_ember',
    cropPreset: 'full',
    imageAssetKey: '',
    imagePrompt: '',
  }));

  const matched = applyVisualMatchingToScenes(scenes, 'mahabharata', MOCK_ASSETS);
  for (let i = 1; i < matched.length; i++) {
    const prev = matched[i - 1];
    const curr = matched[i];
    assert.ok(
      prev.imageAssetKey !== curr.imageAssetKey || prev.cropPreset !== curr.cropPreset,
      `Scene ${i} did not shift asset or cropPreset from previous scene`
    );
  }
});

test('character extraction identifies mythology heroes accurately', () => {
  const found = extractCharactersFromText('Jab Lord Krishna ne Arjun ko Barbarika aur Hanuman ka rahasya bataya');
  assert.ok(found.includes('krishna'));
  assert.ok(found.includes('arjun'));
  assert.ok(found.includes('barbarika'));
  assert.ok(found.includes('hanuman'));
  assert.ok(!found.includes('ravana'));
});

test('curated story vault seeds are rich, unique, and valid (400 total, 100+ distinct characters)', () => {
  assert.equal(CURATED_MB_STORIES.length, 400, 'Expected exactly 400 curated Hindi stories');
  const keys = new Set(CURATED_MB_STORIES.map((s) => s.storyKey));
  assert.equal(keys.size, 400, 'Duplicate story keys detected');

  const validEpics = new Set(['mahabharata', 'ramayana', 'connection']);
  const validPillars = new Set([
    'hidden_fact',
    'untold_story',
    'mystery',
    'forgotten_character',
    'secret_event',
    'surprising_connection',
    'ancient_knowledge',
  ]);
  const validSources = new Set(['valmiki_ramayana', 'vyasa_mahabharata', 'puranic', 'regional_folk']);
  const validChars = new Set(MB_CHARACTER_BIBLE.map((c) => c.id));

  for (const s of CURATED_MB_STORIES) {
    assert.ok(validEpics.has(s.epic), `Invalid epic on ${s.storyKey}: ${s.epic}`);
    assert.ok(validPillars.has(s.pillar), `Invalid pillar on ${s.storyKey}: ${s.pillar}`);
    assert.ok(validSources.has(s.sourceType), `Invalid sourceType on ${s.storyKey}: ${s.sourceType}`);
    assert.ok(s.sourceRef.trim().length > 2, `${s.storyKey} missing sourceRef`);
    assert.ok(s.hooks.length >= 3, `${s.storyKey} should have at least 3 hook options`);
    assert.ok(s.scenes.length >= 4, `${s.storyKey} should have at least 4 scenes`);
    assert.ok(s.characters.length >= 1, `${s.storyKey} should have at least 1 tagged character`);
    for (const c of s.characters) {
      assert.ok(validChars.has(c), `Invalid character ID '${c}' on ${s.storyKey}`);
    }
    for (const sc of s.scenes) {
      assert.ok(sc.narrationLine.trim().length > 10, `${s.storyKey} has empty narration`);
      for (const c of sc.characters) {
        assert.ok(validChars.has(c), `Invalid scene character ID '${c}' on ${s.storyKey}`);
      }
    }
  }
  const usedChars = new Set<string>();
  for (const s of CURATED_MB_STORIES) {
    for (const c of s.characters) usedChars.add(c);
    for (const sc of s.scenes) {
      for (const c of sc.characters) usedChars.add(c);
    }
  }
  assert.ok(usedChars.size >= 100, `Expected 100+ distinct characters used in stories, got ${usedChars.size}`);
});

test('character bible, mood themes, and duration targets are complete', () => {
  assert.ok(MB_CHARACTER_BIBLE.length >= 119, `Expected 119+ characters in bible, got ${MB_CHARACTER_BIBLE.length}`);
  assert.equal(MB_MOOD_THEME_LIST.length, 6);
  for (const d of [45, 60, 90, 120] as const) {
    assert.ok(MB_DURATION_TARGETS[d].scenes >= 5);
    assert.ok(MB_DURATION_TARGETS[d].wordsMax > MB_DURATION_TARGETS[d].wordsMin);
  }
});

test('video candidate filename resolution rejects unsafe paths and prioritizes stored mp4', () => {
  assert.deepEqual(
    buildCandidateVideoFileNames('mb_vid_123', '/app/applet/storage/generated/mb_vid_123.mp4'),
    ['mb_vid_123.mp4']
  );
  assert.deepEqual(
    buildCandidateVideoFileNames('mb_vid_123', '/old/root/custom_name.mp4'),
    ['custom_name.mp4', 'mb_vid_123.mp4']
  );
  assert.deepEqual(
    buildCandidateVideoFileNames('../escape', '/etc/passwd'),
    []
  );
});

test('studio right tab defaults to video player whenever rendered MP4 is available', () => {
  assert.equal(hasRenderableVideo({ renderJobId: 'mb_vid_1', videoAvailable: true }), true);
  assert.equal(hasRenderableVideo({ renderJobId: 'mb_vid_1', videoAvailable: false }), false);
  assert.equal(hasRenderableVideo(null), false);
  assert.equal(defaultStudioRightTab({ renderJobId: 'mb_vid_1', videoAvailable: true }), 'video');
  assert.equal(defaultStudioRightTab({ renderJobId: 'mb_vid_1', videoAvailable: false }), 'storyboard');
  assert.equal(defaultStudioRightTab(null), 'storyboard');
});

test('Hindi phrase-aware caption splitting preserves numbers and clause boundaries', () => {
  const beats1 = splitCaptionIntoBeats('3 दिव्य बाण — पल भर में पूरा युद्ध समाप्त!', 4);
  assert.ok(beats1.length >= 2);
  assert.ok(beats1.some((b) => b.includes('3 दिव्य बाण')));

  const beats2 = splitCaptionIntoBeats('सिर्फ़ सुदर्शन चक्र और आदिशक्ति का युद्ध देखा!', 4);
  assert.ok(!beats2.some((b) => /^\d+$/.test(b.trim())));
  assert.equal(beats2.join(' '), 'सिर्फ़ सुदर्शन चक्र और आदिशक्ति का युद्ध देखा!');
});

test('source badge formats Skanda Purana and epics in respectful Hindi', () => {
  assert.equal(formatSourceBadgeHi('puranic', 'Skanda Purana, Maheswara Khanda'), 'स्रोत: स्कंद पुराण');
  assert.equal(formatSourceBadgeHi('valmiki_ramayana', 'Valmiki Ramayana'), 'स्रोत: वाल्मीकि रामायण');
  assert.equal(formatSourceBadgeHi('vyasa_mahabharata', 'Mahabharata'), 'स्रोत: व्यास महाभारत');
});

test('Barbarika story has 6 unique pinned paintings matching every scene', () => {
  const story = CURATED_MB_STORIES.find((s) => s.storyKey === 'barbarika_three_arrows_mystery');
  assert.ok(story, 'Missing barbarika_three_arrows_mystery story');
  assert.equal(story.scenes.length, 6);
  const pinnedKeys = story.scenes.map((s) => s.imageAssetKey).filter(Boolean);
  assert.equal(pinnedKeys.length, 6, 'Every Barbarika scene must pin a dedicated asset key');
  assert.equal(new Set(pinnedKeys).size, 6, 'Every Barbarika scene must use a unique painting');
});

test('applyVisualMatchingToScenes preserves manually assigned valid imageAssetKey', () => {
  const scenes: MBSceneBeat[] = [
    {
      sceneIndex: 0,
      label: 'Custom pinned',
      role: 'hook',
      hookShift: false,
      durationSec: 6,
      narrationLine: 'एक कटा हुआ सिर',
      onScreenCaption: 'एक कटा हुआ सिर',
      captionHighlightWords: ['सिर'],
      characters: ['krishna'],
      shotType: 'hero_portrait',
      cameraMotion: 'slow_push',
      transition: 'fade',
      moodTheme: 'dwarka_sapphire',
      cropPreset: 'closeup_top',
      imageAssetKey: 'mb_builtin_karna_surya',
      imagePrompt: '',
    },
  ];
  const matched = applyVisualMatchingToScenes(scenes, 'mahabharata', MOCK_ASSETS, { preserveAssigned: true });
  assert.equal(matched[0].imageAssetKey, 'mb_builtin_karna_surya');
  assert.equal(matched[0].cropPreset, 'closeup_top');
});

test('matchAssetForScene resolves newly painted heroes exactly and uses preferredBuiltinPrefixes fallback for unpainted characters', () => {
  const extendedAssets: MBVisualAssetRecord[] = [
    ...MOCK_ASSETS,
    {
      id: 7,
      assetKey: 'mb_builtin_shiva_kailash',
      title: 'Shiva Kailash',
      epic: 'connection',
      characters: ['shiva'],
      moodTags: ['kailash_silver'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/7/image',
      createdAt: '',
    },
    {
      id: 8,
      assetKey: 'mb_builtin_yudhishthira_dharma',
      title: 'Yudhishthira Dharma',
      epic: 'mahabharata',
      characters: ['yudhishthira'],
      moodTags: ['dwarka_sapphire'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/8/image',
      createdAt: '',
    },
  ];

  const shivaMatch = matchAssetForScene(
    {
      characters: ['shiva'],
      epic: 'connection',
      moodTheme: 'kailash_silver',
      shotType: 'hero_portrait',
      sceneIndex: 0,
    },
    extendedAssets
  );
  assert.ok(shivaMatch);
  assert.equal(shivaMatch.asset.assetKey, 'mb_builtin_shiva_kailash');

  const viduraMatch = matchAssetForScene(
    {
      characters: ['vidura'],
      epic: 'mahabharata',
      moodTheme: 'dwarka_sapphire',
      shotType: 'hero_portrait',
      sceneIndex: 0,
    },
    extendedAssets
  );
  assert.ok(viduraMatch);
  assert.equal(
    viduraMatch.asset.assetKey,
    'mb_builtin_yudhishthira_dharma',
    'Expected vidura fallback to prefer role-appropriate yudhishthira painting'
  );
});

test('caption beats strip dangling dashes, keep modifiers with nouns, and support full-narration maxBeats', () => {
  const ctaBeats = splitCaptionIntoBeats('फॉलो करें एमबी रहस्य — रामायण के वीर', 4);
  assert.ok(ctaBeats.length >= 2);
  for (const b of ctaBeats) {
    assert.ok(!/[—–-]$/.test(b), `Beat should not end with dangling dash: "${b}"`);
  }

  const dasharathBeats = splitCaptionIntoBeats('राजा दशरथ के सच्चे मित्र थे जटायु!', 4);
  assert.ok(dasharathBeats.every((b) => !b.endsWith('सच्चे')), `Should not split adjective "सच्चे" from noun: ${JSON.stringify(dasharathBeats)}`);

  const fullSubs = splitCaptionIntoBeats(
    'जटायु जानता था वो रावण से नहीं जीत सकता... फिर भी उसने आसमान में अकेले 10 सिर वाले राजा का रथ तोड़ दिया!',
    4,
    8
  );
  assert.ok(fullSubs.length >= 3, 'Full narration should split into multiple readable beats');
  assert.ok(fullSubs.some((b) => b.includes('जटायु')), 'Hook subtitles must retain hero name जटायु');
});

test('sita fallback never selects deity_laxmi_mata when Ramayana artwork is available', () => {
  const ramAssets: MBVisualAssetRecord[] = [
    ...MOCK_ASSETS,
    {
      id: 44,
      assetKey: 'mb_builtin_deity_laxmi',
      title: 'Mata Lakshmi — Sacred Grace',
      epic: 'connection',
      characters: ['lakshmi'],
      moodTags: ['kailash_silver'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/44/image',
      createdAt: '',
    },
    {
      id: 72,
      assetKey: 'mb_builtin_lakshman_rekha',
      title: 'Lakshman — Panchavati & Lakshman Rekha',
      epic: 'ramayana',
      characters: ['lakshman'],
      moodTags: ['ayodhya_dawn'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/72/image',
      createdAt: '',
    },
  ];
  const sitaMatch = matchAssetForScene(
    {
      characters: ['sita'],
      epic: 'ramayana',
      moodTheme: 'lanka_obsidian',
      shotType: 'hero_portrait',
      sceneIndex: 1,
    },
    ramAssets
  );
  assert.ok(sitaMatch);
  assert.notEqual(sitaMatch.asset.assetKey, 'mb_builtin_deity_laxmi');
  assert.equal(sitaMatch.asset.epic, 'ramayana');
});

test('new character portraits match exact duryodhana, sita, kunti, vibhishan, vyasa, vidura, ganesha, and brahma scenes', () => {
  const portraitAssets: MBVisualAssetRecord[] = [
    ...MOCK_ASSETS,
    {
      id: 101,
      assetKey: 'mb_builtin_duryodhana_throne',
      title: 'Duryodhana Hastinapur Throne',
      epic: 'mahabharata',
      characters: ['duryodhana'],
      moodTags: ['hastinapur_crimson'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/101/image',
      createdAt: '',
    },
    {
      id: 102,
      assetKey: 'mb_builtin_sita_ashoka',
      title: 'Mata Sita Ashoka Vatika',
      epic: 'ramayana',
      characters: ['sita'],
      moodTags: ['lanka_obsidian'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/102/image',
      createdAt: '',
    },
    {
      id: 103,
      assetKey: 'mb_builtin_kunti_dawn',
      title: 'Maharani Kunti Ganga Dawn',
      epic: 'mahabharata',
      characters: ['kunti'],
      moodTags: ['ayodhya_dawn'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/103/image',
      createdAt: '',
    },
    {
      id: 104,
      assetKey: 'mb_builtin_vibhishan_lanka',
      title: 'Vibhishan Lanka Dharma',
      epic: 'ramayana',
      characters: ['vibhishan'],
      moodTags: ['lanka_obsidian'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/104/image',
      createdAt: '',
    },
    {
      id: 105,
      assetKey: 'mb_builtin_vyasa_sage',
      title: 'Maharshi Veda Vyasa',
      epic: 'connection',
      characters: ['vyasa'],
      moodTags: ['kailash_silver'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/105/image',
      createdAt: '',
    },
    {
      id: 106,
      assetKey: 'mb_builtin_vidura_sabha',
      title: 'Mahatma Vidura Wisdom',
      epic: 'mahabharata',
      characters: ['vidura'],
      moodTags: ['dwarka_sapphire'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/106/image',
      createdAt: '',
    },
    {
      id: 107,
      assetKey: 'mb_builtin_ganesha_vedic',
      title: 'Lord Ganesha Scribe',
      epic: 'connection',
      characters: ['ganesha'],
      moodTags: ['kailash_silver'],
      shotType: 'hero_portrait',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/107/image',
      createdAt: '',
    },
    {
      id: 108,
      assetKey: 'mb_builtin_deity_brahma',
      title: 'Lord Brahma Cosmic Creator',
      epic: 'connection',
      characters: ['brahma'],
      moodTags: ['kailash_silver'],
      shotType: 'divine_reveal',
      source: 'builtin',
      mimeType: 'image/jpeg',
      width: 1080,
      height: 1920,
      imageUrl: '/api/v1/mb/assets/108/image',
      createdAt: '',
    },
  ];

  const cases: Array<{ ch: string; epic: 'mahabharata' | 'ramayana' | 'connection'; expectedKey: string }> = [
    { ch: 'duryodhana', epic: 'mahabharata', expectedKey: 'mb_builtin_duryodhana_throne' },
    { ch: 'sita', epic: 'ramayana', expectedKey: 'mb_builtin_sita_ashoka' },
    { ch: 'kunti', epic: 'mahabharata', expectedKey: 'mb_builtin_kunti_dawn' },
    { ch: 'vibhishan', epic: 'ramayana', expectedKey: 'mb_builtin_vibhishan_lanka' },
    { ch: 'vyasa', epic: 'connection', expectedKey: 'mb_builtin_vyasa_sage' },
    { ch: 'vidura', epic: 'mahabharata', expectedKey: 'mb_builtin_vidura_sabha' },
    { ch: 'ganesha', epic: 'connection', expectedKey: 'mb_builtin_ganesha_vedic' },
    { ch: 'brahma', epic: 'connection', expectedKey: 'mb_builtin_deity_brahma' },
  ];

  for (const c of cases) {
    const matched = matchAssetForScene(
      {
        characters: [c.ch],
        epic: c.epic,
        moodTheme: 'kurukshetra_ember',
        shotType: 'hero_portrait',
        sceneIndex: 0,
      },
      portraitAssets
    );
    assert.ok(matched, `Expected match for character ${c.ch}`);
    assert.equal(matched.asset.assetKey, c.expectedKey);
  }
});

test('all 400 curated stories have clean Hindi narration (zero BORI leak) and valid multi-platform SEO limits', () => {
  assert.equal(CURATED_MB_STORIES.length, 400, 'Expected 400 curated stories');

  for (const story of CURATED_MB_STORIES) {
    const bodyText = `${story.title} ${story.summary} ${story.sourceRef} ${story.scenes.map((s) => `${s.narrationLine} ${s.onScreenCaption}`).join(' ')}`;
    assert.ok(!/\bBORI\b/i.test(bodyText), `Unexpected BORI acronym found in story ${story.storyKey}`);

    const pack = buildMultiPlatformSeoPack({
      title: story.title,
      summary: story.summary,
      epic: story.epic,
      pillar: story.pillar,
      sourceType: story.sourceType,
      sourceRef: story.sourceRef,
      characters: story.characters,
      hookLine: story.scenes[0]?.narrationLine,
      ctaLoopLine: story.ctaLoopLine,
    });

    assert.ok(pack.socialSeo.youtube.title.includes('#Shorts'));
    assert.ok(
      pack.socialSeo.youtube.title.length <= 100,
      `YT Shorts title exceeded 100 chars for ${story.storyKey}: ${pack.socialSeo.youtube.title.length}`
    );
    assert.ok(pack.youtubeTags.length >= 6 && pack.youtubeTags.length <= 15);
    assert.ok(pack.socialSeo.instagram.hashtags.length <= 10);
    assert.ok(pack.socialSeo.twitter.text.length <= 135);
    const fullTwitterEst = `${pack.socialSeo.twitter.text} ${pack.socialSeo.twitter.hashtags.join(' ')} ${MYTHOLOGY_MEDIA_BOTTOM_NOTE_TEXT}`;
    assert.ok(
      fullTwitterEst.length <= 270,
      `Estimated X post exceeded 270 chars for ${story.storyKey}: ${fullTwitterEst.length}`
    );
  }

  const trimmed = formatYouTubeShortsTitle(
    'युद्ध जीतने के बाद भगवान श्रीकृष्ण ने अर्जुन को रथ से पहले क्यों उतरने को कहा था और अंत में क्या हुआ',
    true
  );
  assert.ok(trimmed.length <= 100 && trimmed.endsWith(' #Shorts'));
});

test('mythology disclaimer variant omits astrology wording and respects length bounds', () => {
  const withMyth = appendFullDisclaimer('रामायण का यह प्रसंग धर्म की मर्यादा सिखाता है।', {
    maxLength: 5000,
    variant: 'mythology',
  });
  assert.ok(withMyth.includes(MYTHOLOGY_FULL_DESCRIPTION_DISCLAIMER_TEXT));
  assert.ok(!/astrolog|horoscope|numerology/i.test(withMyth));
});


