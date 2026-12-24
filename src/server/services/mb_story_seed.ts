import type { AppDb } from '../db/app_db';
import {
  MB_BRAND_DEFAULTS,
  applyVisualMatchingToScenes,
  buildCharacterStyleLock,
  buildMultiPlatformSeoPack,
  type MBEpic,
  type MBHookMood,
  type MBMoodThemeId,
  type MBPillar,
  type MBSceneBeat,
  type MBScriptBlueprint,
  type MBSourceType,
} from '../../shared/mbRahasyaTypes';
import { listMbVisualAssets } from './mb_visual_service';
import { MB_DESIGN_CATALOG, MB_HOOK_CATALOG } from '../../shared/mbDesignsCatalog';
import { MB_MH_1A_STORIES } from './seeds/mb_mh_1a';
import { MB_MH_1B_STORIES } from './seeds/mb_mh_1b';
import { MB_MH_1C_STORIES } from './seeds/mb_mh_1c';
import { MB_MH_2A_STORIES } from './seeds/mb_mh_2a';
import { MB_MH_2B_STORIES } from './seeds/mb_mh_2b';
import { MB_RM_1A_STORIES } from './seeds/mb_rm_1a';
import { MB_RM_1B_STORIES } from './seeds/mb_rm_1b';
import { MB_RM_2A_STORIES } from './seeds/mb_rm_2a';
import { MB_RM_CONN_2B_STORIES } from './seeds/mb_rm_conn_2b';
import { MB_V2_MH_1_STORIES } from './seeds/mb_v2_mh_1';
import { MB_V2_MH_2_STORIES } from './seeds/mb_v2_mh_2';
import { MB_V2_MH_3_STORIES } from './seeds/mb_v2_mh_3';
import { MB_V2_MH_4_STORIES } from './seeds/mb_v2_mh_4';
import { MB_V2_MH_5_STORIES } from './seeds/mb_v2_mh_5';
import { MB_V2_RM_1_STORIES } from './seeds/mb_v2_rm_1';
import { MB_V2_RM_2_STORIES } from './seeds/mb_v2_rm_2';
import { MB_V2_RM_3_STORIES } from './seeds/mb_v2_rm_3';
import { MB_V2_CONN_1_STORIES } from './seeds/mb_v2_conn_1';
import { MB_V2_CONN_2_STORIES } from './seeds/mb_v2_conn_2';

export interface CuratedStorySeed {
  storyKey: string;
  epic: MBEpic;
  pillar: MBPillar;
  sourceType: MBSourceType;
  sourceRef: string;
  title: string;
  summary: string;
  characters: string[];
  defaultHookMood: MBHookMood;
  defaultTheme: MBMoodThemeId;
  hooks: Array<{ mood: MBHookMood; label: string; spokenLine: string; onScreenText: string; highlightWords: string[] }>;
  ctaLoopLine: string;
  hashtags: string[];
  scenes: Array<{
    label: string;
    role: MBSceneBeat['role'];
    hookShift: boolean;
    durationSec: number;
    narrationLine: string;
    onScreenCaption: string;
    captionHighlightWords: string[];
    characters: string[];
    shotType: MBSceneBeat['shotType'];
    cameraMotion: MBSceneBeat['cameraMotion'];
    transition: MBSceneBeat['transition'];
    moodTheme?: MBMoodThemeId;
    cropPreset: MBSceneBeat['cropPreset'];
    imageAssetKey?: string;
    visualFocus: string;
  }>;
}

export const CURATED_MB_STORIES: CuratedStorySeed[] = [
  {
    storyKey: 'krishna_arjun_hanuman_ratha_explode',
    epic: 'mahabharata',
    pillar: 'secret_event',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Shalya Parva (Ch. 62)',
    title: 'श्री कृष्ण ने अर्जुन को रथ से पहले क्यों उतारा?',
    summary: 'युद्ध ख़त्म होते ही जैसे ही श्री कृष्ण और अर्जुन रथ से उतरे, अर्जुन का दिव्य रथ आग का गोला बनकर राख हो गया। क्यों?',
    characters: ['krishna', 'arjun'],
    defaultHookMood: 'question',
    defaultTheme: 'kurukshetra_ember',
    hooks: [
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'युद्ध जीतने के बाद श्री कृष्ण ने अर्जुन को रथ से पहले क्यों उतारा? जब अर्जुन उतरे, अगले ही पल कुछ ऐसा हुआ जो आपके होश उड़ा देगा!',
        onScreenText: 'श्री कृष्ण ने अर्जुन को पहले क्यों उतारा?',
        highlightWords: ['क्यों', 'उतारा'],
      },
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'कुरुक्षेत्र के 18 दिन तक जो रथ सबसे ख़तरनाक अस्त्रों से नहीं टूटा... वो बिना किसी के छुए एक सेकंड में राख हो गया!',
        onScreenText: 'बिना छुए राख हो गया अर्जुन का रथ!',
        highlightWords: ['राख', 'रथ'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'अर्जुन को लगा था वो अपनी ताक़त से युद्ध जीते हैं... पर उस आख़िरी शाम श्री कृष्ण की ख़ामोशी ने सारा सच कह दिया।',
        onScreenText: 'उस आख़िरी शाम का असली सच',
        highlightWords: ['असली', 'सच'],
      },
    ],
    ctaLoopLine: 'ऐसे ही श्री कृष्ण और अर्जुन के अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#KrishnaArjun', '#Mahabharata', '#Kurukshetra', '#UntoldStory'],
    scenes: [
      {
        label: 'Hook — The Last Evening',
        role: 'hook',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'युद्ध जीतने के बाद श्री कृष्ण ने अर्जुन को रथ से पहले क्यों उतारा? जब अर्जुन उतरे, अगले ही पल कुछ ऐसा हुआ जो आपके होश उड़ा देगा!',
        onScreenCaption: 'श्री कृष्ण ने अर्जुन को रथ से पहले क्यों उतारा?',
        captionHighlightWords: ['पहले', 'क्यों'],
        characters: ['krishna', 'arjun'],
        shotType: 'duo_confrontation',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        visualFocus: 'Golden war chariot of Krishna and Arjun at smoky fiery Kurukshetra sunset',
      },
      {
        label: 'Setup — 18 Days of Fire',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: '18 दिन तक इस रथ ने भीष्म के बाण, द्रोण के अस्त्र और कर्ण के दिव्य प्रहार झेले... पर यह रथ एक बार भी नहीं हिला।',
        onScreenCaption: '18 दिन तक इस रथ ने दिव्य अस्त्र झेले',
        captionHighlightWords: ['दिव्य', 'अस्त्र'],
        characters: ['arjun'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_right',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Arjun gripping Gandiva bow amidst golden arrows and swirling battlefield dust',
      },
      {
        label: 'Mystery — Krishna Stops Him',
        role: 'mystery',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'जब अर्जुन ने कहा पहले आप उतरिए माधव, तो श्री कृष्ण मुस्कुराए और बोले — नहीं पार्थ, आज पहले तुम नीचे जाओ।',
        onScreenCaption: 'श्री कृष्ण मुस्कुराए: "आज पहले तुम उतरो पार्थ"',
        captionHighlightWords: ['पहले', 'पार्थ'],
        characters: ['krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_top',
        visualFocus: 'Close-up of Lord Krishna serene knowing smile with peacock crown in indigo twilight',
      },
      {
        label: 'Reveal — The Chariot Explodes',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'जैसे ही अर्जुन नीचे क़दम रखते हैं और श्री कृष्ण लगाम छोड़ते हैं... ध्वजा पर बैठे हनुमान जी हवा में उड़ान भर लेते हैं और अगले ही पल रथ जलकर राख बन जाता है!',
        onScreenCaption: 'पलक झपकते ही रथ आग का गोला बन गया!',
        captionHighlightWords: ['रथ', 'आग'],
        characters: ['krishna', 'arjun'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'detail_zoom',
        visualFocus: 'Dramatic molten embers surging around golden chariot wheel under dark crimson sky',
      },
      {
        label: 'Twist — The Truth Spoken',
        role: 'twist',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'तब श्री कृष्ण ने बताया — यह रथ तो द्रोण और कर्ण के अस्त्रों से पहले ही भस्म हो चुका था। बस मेरे और हनुमान के संकल्प ने इसे अब तक बचा रखा था!',
        onScreenCaption: 'यह रथ पहले ही भस्म हो चुका था!',
        captionHighlightWords: ['पहले', 'भस्म'],
        characters: ['krishna'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_center',
        visualFocus: 'Cosmic blue portrait of Lord Krishna radiating calm divine truth',
      },
      {
        label: 'CTA — Loop',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'अहंकार हमेशा युद्ध के बाद टूटता है। ऐसे ही अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna', 'arjun'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Wide twilight vista of Krishna and Arjun standing beside smoking horizon',
      },
    ],
  },
  {
    storyKey: 'krishna_arjun_surya_eclipse_secret',
    epic: 'mahabharata',
    pillar: 'mystery',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Drona Parva (Ch. 146)',
    title: '14वें दिन सूर्य को किसने छुपाया था?',
    summary: 'क्या सच में श्री कृष्ण ने सुदर्शन चक्र से सूरज छुपाया था? जानिए व्यास महाभारत में लिखा असली रहस्य!',
    characters: ['krishna', 'arjun'],
    defaultHookMood: 'twist',
    defaultTheme: 'dwarka_sapphire',
    hooks: [
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'आपने सुना होगा कि श्री कृष्ण ने सुदर्शन चक्र से सूरज छुपा दिया था... पर असली महाभारत में कुछ और ही लिखा है!',
        onScreenText: 'सुदर्शन से सूरज? असली सच देखो!',
        highlightWords: ['असली', 'सच'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'अभिमन्यु की मौत के बाद अर्जुन ने आग में कूदने की क़सम खाई... फिर दोपहर में ही रात कैसे हो गई?',
        onScreenText: 'दोपहर में रात कैसे हो गई?',
        highlightWords: ['रात', 'कैसे'],
      },
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'अर्जुन की सबसे ख़तरनाक क़सम और श्री कृष्ण की सबसे तेज़ चाल — जिसे सुनकर पूरी कौरव सेना जाल में फँस गई!',
        onScreenText: 'श्री कृष्ण की सबसे ख़तरनाक चाल!',
        highlightWords: ['सबसे', 'ख़तरनाक'],
      },
    ],
    ctaLoopLine: 'क्या आप यह सच जानते थे? कमेंट में "जय श्री कृष्ण" लिखें और फॉलो करें!',
    hashtags: ['#MBRahasya', '#Krishna', '#Arjun', '#Jayadratha', '#MahabharataFacts'],
    scenes: [
      {
        label: 'Hook — The Myth vs Text',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'आपने सुना होगा कि श्री कृष्ण ने सुदर्शन चक्र से सूरज छुपा दिया था... पर असली महाभारत में कुछ और ही लिखा है!',
        onScreenCaption: 'सुदर्शन से सूरज? असली सच अलग है!',
        captionHighlightWords: ['असली', 'सच'],
        characters: ['krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_top',
        visualFocus: 'Intense cosmic portrait of Lord Krishna with glowing eyes in indigo eclipse light',
      },
      {
        label: 'Setup — Arjun Oath',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: '14वें दिन अर्जुन ने प्रतिज्ञा ली थी — अगर सूर्यास्त से पहले जयद्रथ को नहीं मारा, तो मैं ख़ुद आग में समा जाऊँगा।',
        onScreenCaption: 'सूर्यास्त से पहले जयद्रथ, वरना अग्नि समाधि',
        captionHighlightWords: ['अग्नि', 'समाधि'],
        characters: ['arjun'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Fierce Arjun drawing Gandiva bow with burning resolve at fiery dusk',
      },
      {
        label: 'Mystery — Sudden Darkness',
        role: 'mystery',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'शाम के वक़्त अचानक कुरुक्षेत्र में घोर अँधेरा छा गया। जयद्रथ ख़ुशी से बाहर निकलकर हँसने लगा और ऊपर आसमान देखने लगा।',
        onScreenCaption: 'अचानक अँधेरा! जयद्रथ जाल में फँस गया',
        captionHighlightWords: ['जाल', 'फँस'],
        characters: ['krishna', 'arjun'],
        shotType: 'duo_confrontation',
        cameraMotion: 'pan_left',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Krishna leaning quietly toward Arjun on shadowed chariot under darkened sun',
      },
      {
        label: 'Reveal — Yoga-Maya Darkness',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'व्यास महाभारत के मुताबिक़ श्री कृष्ण ने चक्र नहीं, बल्कि अपनी योगमाया से सिर्फ़ धुंध और बादलों का अँधेरा रच दिया था!',
        onScreenCaption: 'चक्र नहीं — योगमाया का अँधेरा था!',
        captionHighlightWords: ['योगमाया', 'अँधेरा'],
        characters: ['krishna'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Lord Krishna silhouetted against mystic eclipse clouds and blue cosmic rays',
      },
      {
        label: 'Action — The Final Arrow',
        role: 'twist',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'उसी पल श्री कृष्ण ने कहा — पार्थ, सूरज अभी डूबा नहीं है! और अर्जुन के एक ही गांडीव बाण ने खेल ख़त्म कर दिया।',
        onScreenCaption: '"पार्थ, सूरज अभी डूबा नहीं है!"',
        captionHighlightWords: ['डूबा', 'नहीं'],
        characters: ['arjun'],
        shotType: 'action_midshot',
        cameraMotion: 'zoom_in_punch',
        transition: 'smoothleft',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_right',
        visualFocus: 'Arjun releasing blazing golden arrow from Gandiva bow',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'क्या आप यह सच पहले जानते थे? कमेंट में "जय श्री कृष्ण" लिखें और फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — असली ग्रंथों का सच',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna', 'arjun'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Krishna and Arjun framed wide against fading golden-indigo battlefield horizon',
      },
    ],
  },
  {
    storyKey: 'krishna_arjun_shiva_pashupata',
    epic: 'mahabharata',
    pillar: 'hidden_fact',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Vana Parva (Kairata Parva)',
    title: 'जब अर्जुन ने शिव जी पर बाण चला दिया',
    summary: 'युद्ध से पहले अर्जुन ने एक किरात शिकारी से युद्ध किया — और हार के बाद उन्हें पता चला वो सामने महादेव थे!',
    characters: ['arjun', 'krishna'],
    defaultHookMood: 'enthusiastic',
    defaultTheme: 'kailash_silver',
    hooks: [
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'एक बार अर्जुन ने बिना जाने ख़ुद महादेव पर बाण चला दिया था — और उनके सारे तीर शून्य बन गए!',
        onScreenText: 'अर्जुन ने ख़ुद महादेव पर बाण चला दिया!',
        highlightWords: ['महादेव', 'बाण'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'गांडीव धनुष दुनिया में अजेय था... फिर एक आम शिकारी ने उसे एक हाथ से कैसे रोक दिया?',
        onScreenText: 'कैसे रुक गया अजेय गांडीव?',
        highlightWords: ['रुक', 'गांडीव'],
      },
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'अर्जुन ने मिट्टी के शिवलिंग पर फूल चढ़ाए... और वो फूल उस शिकारी के सिर पर दिखाई दिए!',
        onScreenText: 'शिवलिंग के फूल शिकारी के सिर पर!',
        highlightWords: ['शिकारी', 'फूल'],
      },
    ],
    ctaLoopLine: 'हर हर महादेव कमेंट करें और ऐसी ही वीर-गाथाओं के लिए फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Arjun', '#Mahadev', '#Pashupatastra', '#Mahabharata'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'एक बार अर्जुन ने बिना जाने ख़ुद महादेव पर बाण चला दिया था — और उनके सारे तीर हवा में ही ग़ायब हो गए!',
        onScreenCaption: 'अर्जुन के सारे तीर ग़ायब हो गए!',
        captionHighlightWords: ['ग़ायब', 'तीर'],
        characters: ['arjun'],
        shotType: 'action_midshot',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kailash_silver',
        cropPreset: 'closeup_top',
        visualFocus: 'Arjun standing astonished in moonlit forest gripping Gandiva bow',
      },
      {
        label: 'Setup',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'श्री कृष्ण के इशारे पर अर्जुन हिमालय में पाशुपतास्त्र पाने की तपस्या कर रहे थे। तभी एक सूअर के शिकार को लेकर उनका एक शिकारी से विवाद हो गया।',
        onScreenCaption: 'श्री कृष्ण के इशारे पर हिमालय में तपस्या',
        captionHighlightWords: ['हिमालय', 'तपस्या'],
        characters: ['krishna', 'arjun'],
        shotType: 'duo_confrontation',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kailash_silver',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Krishna calmly advising Arjun against silver mountain dawn mist',
      },
      {
        label: 'Reveal',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'अर्जुन थककर रक्त से भीग गए और मिट्टी के शिवलिंग पर फूल चढ़ाए। अगले ही पल वो सारे फूल उस शिकारी के सिर पर चमक रहे थे!',
        onScreenCaption: 'शिवलिंग के फूल शिकारी के सिर पर चमके!',
        captionHighlightWords: ['शिकारी', 'चमके'],
        characters: ['arjun'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'full',
        visualFocus: 'Arjun kneeling in silver cosmic forest radiance with bowed head',
      },
      {
        label: 'Twist',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'वो शिकारी स्वयं भगवान शिव थे! अर्जुन के साहस से ख़ुश होकर उन्हें मिला दुनिया का सबसे ख़तरनाक अस्त्र — पाशुपतास्त्र।',
        onScreenCaption: 'प्रसन्न होकर शिव जी ने दिया पाशुपतास्त्र',
        captionHighlightWords: ['पाशुपतास्त्र'],
        characters: ['arjun'],
        shotType: 'artifact_detail',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'detail_zoom',
        visualFocus: 'Glowing cosmic arrow energy gathering along Gandiva bowstring',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'हर हर महादेव कमेंट करें और ऐसे ही अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna', 'arjun'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Wide heroic silhouette of Krishna and Arjun in twilight glow',
      },
    ],
  },
  {
    storyKey: 'karna_kavach_surya_warning',
    epic: 'mahabharata',
    pillar: 'untold_story',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Vana Parva (Kundalaharana Parva)',
    title: 'रात को सूर्य देव ने कर्ण को क्या चेतावनी दी?',
    summary: 'इंद्र देव के ब्राह्मण भेष में आने से पहले रात को सूर्य देव ने कर्ण को समझाया था — फिर भी कर्ण ने कवच क्यों दिया?',
    characters: ['karna', 'surya', 'indra'],
    defaultHookMood: 'emotional',
    defaultTheme: 'kurukshetra_ember',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'कर्ण को पहले ही पता था कि दान देने से उसकी मौत पक्की है... फिर भी उसने अपनी छाती चीरकर कवच दे दिया!',
        onScreenText: 'मौत जानकर भी कवच क्यों दिया?',
        highlightWords: ['जानकर', 'कवच'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'जब ख़ुद सूर्य देव ने कर्ण को मना किया, तो कर्ण ने अपने पिता को क्या जवाब दिया?',
        onScreenText: 'कर्ण का वो ख़तरनाक जवाब!',
        highlightWords: ['ख़तरनाक', 'जवाब'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'कवच के बदले इंद्र को भी कुछ ऐसा देना पड़ा था... जिसके बाद श्री कृष्ण तक चिंता में आ गए!',
        onScreenText: 'कवच के बदले मिला ख़तरनाक वर!',
        highlightWords: ['ख़तरनाक', 'वर'],
      },
    ],
    ctaLoopLine: 'दानवीर कर्ण के लिए कमेंट में "नमन" लिखें और फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Karna', '#Suryaputra', '#Mahabharata', '#DanveerKarna'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'कर्ण को पहले ही पता था कि कवच देने से उसकी मौत पक्की है... फिर भी उसने मुस्कुराकर अपनी छाती चीर दी!',
        onScreenCaption: 'मौत जानकर भी कर्ण ने कवच दे दिया!',
        captionHighlightWords: ['कवच', 'दिया'],
        characters: ['karna'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_top',
        visualFocus: 'Karna stoic noble portrait backlit by blazing amber sunrise',
      },
      {
        label: 'Warning from Surya Dev',
        role: 'setup',
        hookShift: false,
        durationSec: 11,
        narrationLine: 'उस रात ख़ुद सूर्य देव सपने में आए और बोले — पुत्र, कल इंद्र ब्राह्मण बनकर तुम्हारा कवच माँगेंगे। मत देना, वरना तुम्हारे प्राण ख़तरे में पड़ जाएँगे।',
        onScreenCaption: 'सूर्य देव की चेतावनी: "कवच मत देना!"',
        captionHighlightWords: ['मत', 'देना'],
        characters: ['karna', 'surya'],
        shotType: 'divine_reveal',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        visualFocus: 'Blazing solar aura framing Karna in golden kavach and kundal at dawn',
      },
      {
        label: 'Karna Reply',
        role: 'mystery',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'पर कर्ण ने कहा — पिता जी, जिसको दुनिया दानवीर कहती है, अगर वही जान बचाकर दान न दे, तो ऐसी ज़िंदगी से यश बेहतर है!',
        onScreenCaption: '"जान से बढ़कर यश होता है!"',
        captionHighlightWords: ['यश', 'होता'],
        characters: ['karna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Karna proud emotional gaze with glowing golden kundal earrings',
      },
      {
        label: 'The Secret Exchange',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'अगली सुबह कवच काटकर देते ही शर्मिंदा इंद्र ने कर्ण को दी वासवी शक्ति — एक ऐसा अस्त्र जो किसी को भी, यहाँ तक कि अर्जुन को भी मार सकता था!',
        onScreenCaption: 'बदले में मिली वासवी शक्ति — एक बार का काल!',
        captionHighlightWords: ['वासवी', 'शक्ति'],
        characters: ['karna', 'indra'],
        shotType: 'artifact_detail',
        cameraMotion: 'pan_right',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'detail_zoom',
        visualFocus: 'Molten golden kavach armor gleaming with blazing lightning glow',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'क्या इतिहास में कर्ण जैसा कोई दूसरा दानी था? कमेंट में अपनी राय लिखें और फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — अनसुना महाभारत',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['karna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Wide sunrise painting of Karna standing unwavering against orange sky',
      },
    ],
  },
  {
    storyKey: 'barbarika_three_arrows_mystery',
    epic: 'mahabharata',
    pillar: 'forgotten_character',
    sourceType: 'puranic',
    sourceRef: 'Skanda Purana, Maheswara Khanda (Kaumarika Khanda)',
    title: 'बर्बरीक के 3 बाण जो पल भर में महाभारत ख़त्म कर देते',
    summary: 'भीम के पौत्र बर्बरीक को मिले 3 अमोघ बाण, पीपल के पत्ते की परीक्षा, और श्री कृष्ण को शीश दान की असली कथा — स्कंद पुराण परंपरा से।',
    characters: ['barbarika', 'krishna', 'adi_shakti'],
    defaultHookMood: 'strange',
    defaultTheme: 'dwarka_sapphire',
    hooks: [
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'एक कटा हुआ सिर… जिसने पहाड़ की चोटी से 18 दिन तक पूरा महाभारत अपनी आँखों से देखा!',
        onScreenText: 'एक कटा हुआ सिर… जिसने 18 दिन युद्ध देखा!',
        highlightWords: ['कटा', 'सिर', '18'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'सिर्फ़ 3 बाणों में पूरा युद्ध ख़त्म! तो फिर श्री कृष्ण ने बर्बरीक को लड़ने से क्यों रोका?',
        onScreenText: 'सिर्फ़ 3 बाणों में पूरा महाभारत ख़त्म?',
        highlightWords: ['3', 'बाणों', 'ख़त्म'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'जब श्री कृष्ण ने एक वीर योद्धा से उसका शीश माँगा, तो बदले में उसे मिला पूरे कलयुग का वरदान!',
        onScreenText: 'कैसे बने बर्बरीक… खाटू श्याम?',
        highlightWords: ['बर्बरीक', 'खाटू', 'श्याम'],
      },
    ],
    ctaLoopLine: 'कमेंट में "जय श्री श्याम" लिखें और ऐसे ही प्रामाणिक रहस्यों के लिए फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Barbarika', '#KhatuShyam', '#SkandaPurana', '#Mahabharata'],
    scenes: [
      {
        label: 'Hook — Reverent Sheesh Daan Overlooking War',
        role: 'hook',
        hookShift: true,
        durationSec: 7,
        narrationLine: 'एक कटा हुआ सिर… जिसने पहाड़ की चोटी से 18 दिन तक पूरा महाभारत अपनी आँखों से देखा!',
        onScreenCaption: 'एक कटा हुआ सिर… जिसने 18 दिन युद्ध देखा!',
        captionHighlightWords: ['कटा', 'सिर', '18'],
        characters: ['barbarika'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        imageAssetKey: 'mb_builtin_barbarika_hilltop',
        visualFocus: 'Reverent divine visage of Barbarika crowned on hilltop altar overlooking twilight Kurukshetra torches',
      },
      {
        label: 'Setup — Three Divine Arrows',
        role: 'setup',
        hookShift: false,
        durationSec: 9,
        narrationLine: 'घटोत्कच के वीर पुत्र बर्बरीक को 3 दिव्य बाण मिले थे — पहला लक्ष्य चिह्नित करता, दूसरा रक्षितों को बचाता, और तीसरा पल भर में सबका अंत कर देता!',
        onScreenCaption: '3 दिव्य बाण — पल भर में पूरा युद्ध समाप्त!',
        captionHighlightWords: ['3', 'दिव्य', 'बाण'],
        characters: ['barbarika'],
        shotType: 'action_midshot',
        cameraMotion: 'slow_push',
        transition: 'smoothleft',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        imageAssetKey: 'mb_builtin_barbarika_arrows',
        visualFocus: 'Young armored warrior Barbarika holding three glowing golden arrows under silver moonlight',
      },
      {
        label: 'Mystery — Peepal Tree Leaf Test',
        role: 'mystery',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'ब्राह्मण रूप में श्री कृष्ण ने परीक्षा ली और एक पीपल का पत्ता अपने पाँव के नीचे छिपा लिया — पर बर्बरीक का बाण हर पत्ते को भेदकर सीधे कृष्ण के पाँव पर मंडराने लगा!',
        onScreenCaption: 'पीपल के पत्ते की परीक्षा — बाण पाँव पर आ रुका!',
        captionHighlightWords: ['पीपल', 'पत्ते', 'बाण'],
        characters: ['krishna', 'barbarika'],
        shotType: 'duo_confrontation',
        cameraMotion: 'pan_right',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        imageAssetKey: 'mb_builtin_krishna_peepal',
        visualFocus: 'Shri Krishna in Brahmin disguise hiding one peepal leaf beneath his foot while golden pierced arrow hovers above',
      },
      {
        label: 'Twist — The Losing Side Vow & Sheesh Daan',
        role: 'twist',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'बर्बरीक का अपनी माँ को वचन था कि वो हमेशा हारने वाली तरफ़ से लड़ेगा। श्री कृष्ण समझ गए — इससे दोनों सेनाएँ नष्ट हो जाएँगी! धर्म बचाने को उन्होंने उसका शीश दान माँगा।',
        onScreenCaption: '"हारने वाली तरफ़" का वचन — इसलिए माँगा शीश दान!',
        captionHighlightWords: ['हारने', 'शीश', 'दान'],
        characters: ['krishna'],
        shotType: 'divine_reveal',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        imageAssetKey: 'mb_builtin_krishna_chakra',
        visualFocus: 'Parthasarathi Shri Krishna raising blazing Sudarshan Chakra above dark Kurukshetra storm clouds',
      },
      {
        label: 'Reveal — Skanda Purana Vision of Chakra & Shakti',
        role: 'reveal',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'युद्ध के बाद जब बर्बरीक से पूछा गया कि किसने विजय पाई, तो स्कंद पुराण परंपरा के अनुसार उसने कहा — मैंने सिर्फ़ श्री कृष्ण का सुदर्शन चक्र और आदिशक्ति को युद्ध करते देखा!',
        onScreenCaption: 'सिर्फ़ सुदर्शन चक्र और आदिशक्ति का युद्ध देखा!',
        captionHighlightWords: ['सुदर्शन', 'चक्र', 'आदिशक्ति'],
        characters: ['adi_shakti'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        imageAssetKey: 'mb_builtin_shakti_vision',
        visualFocus: 'Awe-inspiring cosmic vision of Adi Shakti radiating golden-crimson light over distant Kurukshetra chariots',
      },
      {
        label: 'CTA — Khatu Shyam Blessing',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'इसी अद्वितीय बलिदान से बर्बरीक बने कलयुग में हारे का सहारा — खाटू श्याम! कमेंट में लिखें "जय श्री श्याम" और फॉलो करें एमबी रहस्य।',
        onScreenCaption: 'हारे का सहारा — जय श्री श्याम!',
        captionHighlightWords: ['हारे', 'श्याम'],
        characters: ['barbarika'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'full',
        imageAssetKey: 'mb_builtin_khatu_temple',
        visualFocus: 'Serene pre-dawn sandstone hilltop temple inspired by Khatu Shyam Ji lined with golden diyas',
      },
    ],
  },
  {
    storyKey: 'hanuman_surya_ram_sun_ring_mystery',
    epic: 'ramayana',
    pillar: 'mystery',
    sourceType: 'regional_folk',
    sourceRef: 'Ramayana Folklore & Puranic Traditions',
    title: 'जब हनुमान जी को राम के बारे में सबसे बड़ा सच पता चला',
    summary: 'राम की अँगूठी पाताल में गिरी तो हज़ारों अँगूठियों का ढेर मिला! वासुकी ने हनुमान जी को जो बताया उसने वक़्त का रहस्य खोल दिया।',
    characters: ['hanuman', 'ram'],
    defaultHookMood: 'strange',
    defaultTheme: 'lanka_obsidian',
    hooks: [
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'पाताल लोक में जब हनुमान जी ने श्री राम की अँगूठी ढूँढ़ी... वहाँ एक नहीं, हज़ारों बिल्कुल एक जैसी अँगूठियाँ थीं!',
        onScreenText: 'पाताल में हज़ारों राम की अँगूठियाँ?',
        highlightWords: ['हज़ारों', 'अँगूठियाँ'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'क्या रामायण सिर्फ़ एक बार हुई थी? हनुमान जी को जो सच पता चला, वो दिमाग़ हिला देगा!',
        onScreenText: 'क्या रामायण सिर्फ़ एक बार हुई?',
        highlightWords: ['सिर्फ़', 'एक'],
      },
      {
        mood: 'connection',
        label: 'Epic Connection',
        spokenLine: 'हर युग में वही कहानी, वही राम, वही हनुमान — समय चक्र का सबसे प्राचीन रहस्य!',
        onScreenText: 'प्राचीन भारत का समय चक्र रहस्य!',
        highlightWords: ['समय', 'चक्र'],
      },
    ],
    ctaLoopLine: 'जय श्री राम कमेंट करें और ऐसे ही अनसुने रहस्यों के लिए फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Hanuman', '#ShriRam', '#Ramayana', '#TimeLoop'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'पाताल लोक में जब हनुमान जी ने श्री राम की अँगूठी ढूँढ़ी... वहाँ एक नहीं, हज़ारों बिल्कुल एक जैसी अँगूठियाँ रखी थीं!',
        onScreenCaption: 'पाताल में हज़ारों एक जैसी अँगूठियाँ!',
        captionHighlightWords: ['हज़ारों', 'अँगूठियाँ'],
        characters: ['hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Epic radiant Lord Hanuman gazing downward in awe against dark amber twilight',
      },
      {
        label: 'Setup',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'जब श्री राम का धरती से जाने का समय आया, तो यमराज को रोकने के लिए राम ने अपनी अँगूठी एक छोटी-सी दरार में गिरा दी और हनुमान जी को उसे लाने भेजा।',
        onScreenCaption: 'राम ने अपनी अँगूठी पाताल में गिरा दी',
        captionHighlightWords: ['पाताल', 'अँगूठी'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Serene Lord Ram standing in misty golden dawn forest holding Kodanda bow',
      },
      {
        label: 'Reveal',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'नागराज वासुकी मुस्कुराए और बोले — ये सब अँगूठियाँ पिछले कल्पों के राम की हैं! हर बार जब राम जाते हैं, एक हनुमान यहाँ तक आता है।',
        onScreenCaption: '"ये सब पिछले युगों के राम की हैं!"',
        captionHighlightWords: ['युगों', 'राम'],
        characters: ['hanuman'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'detail_zoom',
        visualFocus: 'Hanuman amidst glowing ancient golden embers and deep shadowed cliffs',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'वक़्त एक सीधी रेखा नहीं, एक चक्र है! जय श्री राम कमेंट करें और फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'जय श्री राम — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram', 'hanuman'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Golden dawn glow over ancient temple ruins and tranquil sky',
      },
    ],
  },
  {
    storyKey: 'urmila_14_years_sleep_sacrifice',
    epic: 'ramayana',
    pillar: 'forgotten_character',
    sourceType: 'regional_folk',
    sourceRef: 'Ramayana Folklore & Avadhi Tradition',
    title: 'उर्मिला का 14 साल का सबसे बड़ा बलिदान',
    summary: 'लक्ष्मण 14 साल तक जाग सके क्योंकि अयोध्या में एक ऐसी स्त्री थीं जिसने उनके हिस्से की पूरी नींद अपने ऊपर ले ली थी।',
    characters: ['urmila', 'lakshman', 'ram'],
    defaultHookMood: 'emotional',
    defaultTheme: 'ayodhya_dawn',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'लक्ष्मण के त्याग को पूरी दुनिया जानती है... पर जिसने 14 साल तक उनके हिस्से की नींद अपने ऊपर ले ली, उसे सब भूल गए।',
        onScreenText: '14 साल की नींद का भुला हुआ बलिदान!',
        highlightWords: ['भुला', 'बलिदान'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'मेघनाद को वही मार सकता था जो 14 साल तक न सोया हो... पर यह इंसान के लिए कैसे मुमकिन हुआ?',
        onScreenText: '14 साल बिना सोए? कैसे हुआ?',
        highlightWords: ['कैसे', 'हुआ'],
      },
      {
        mood: 'twist',
        label: 'Hidden Fact',
        spokenLine: 'रामायण की सबसे कम चर्चा होने वाली वीरांगना ने अकेले लंका युद्ध जीतने की चाबी दी थी!',
        onScreenText: 'लंका जीतने की असली चाबी थीं उर्मिला!',
        highlightWords: ['असली', 'उर्मिला'],
      },
    ],
    ctaLoopLine: 'उर्मिला के इस बलिदान को नमन करने के लिए वीडियो सेव करें और फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Urmila', '#Lakshman', '#Ramayana', '#ForgottenHero'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'लक्ष्मण के त्याग को पूरी दुनिया जानती है... पर जिसने 14 साल तक उनके हिस्से की नींद अपने ऊपर ले ली, उसे सब भूल गए।',
        onScreenCaption: '14 साल की नींद — उर्मिला का अनसुना त्याग!',
        captionHighlightWords: ['अनसुना', 'त्याग'],
        characters: ['urmila', 'lakshman'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_top',
        visualFocus: 'Quiet golden dawn sandstone palace chamber bathed in warm soft light',
      },
      {
        label: 'Setup',
        role: 'setup',
        hookShift: false,
        durationSec: 11,
        narrationLine: 'वनवास की पहली रात जब निद्रा देवी लक्ष्मण के पास आईं, तो लक्ष्मण ने हाथ जोड़कर कहा — मुझे 14 साल जागना है, मेरी नींद मेरी पत्नी उर्मिला को दे दो।',
        onScreenCaption: '"मेरी 14 साल की नींद उर्मिला को दे दो"',
        captionHighlightWords: ['उर्मिला', 'नींद'],
        characters: ['lakshman', 'ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'pan_left',
        transition: 'dissolve',
        moodTheme: 'dandaka_mist',
        cropPreset: 'full',
        visualFocus: 'Misty emerald forest clearing at first dawn with noble warrior bow silhouette',
      },
      {
        label: 'Reveal',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'उर्मिला ने बिना शिकायत इसे स्वीकार किया। और इसी एक त्याग ने लक्ष्मण को वो योग्य बनाया जो इंद्रजीत मेघनाद का वध कर सके!',
        onScreenCaption: 'इसी बलिदान से हुआ इंद्रजीत का अंत!',
        captionHighlightWords: ['इंद्रजीत', 'अंत'],
        characters: ['ram', 'urmila'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_center',
        visualFocus: 'Sacred saffron sunrise streaming through ancient Ayodhya temple arches',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'इतिहास में कुछ बलिदान शोर नहीं मचाते, पर युग बदल देते हैं। फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — अनसुनी कथाएँ',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Warm serene sunrise over misty Dandaka forest horizon',
      },
    ],
  },
  {
    storyKey: 'ramayana_mahabharata_hanuman_bhima_link',
    epic: 'connection',
    pillar: 'surprising_connection',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Vana Parva (Ch. 147–151)',
    title: 'रामायण और महाभारत का वो सबसे बड़ा जुड़ाव',
    summary: 'क्या आपको पता है हनुमान जी ख़ुद महाभारत के दौरान भीम से मिले थे और अर्जुन के रथ पर बैठे थे?',
    characters: ['hanuman', 'krishna', 'arjun'],
    defaultHookMood: 'connection',
    defaultTheme: 'kailash_silver',
    hooks: [
      {
        mood: 'connection',
        label: 'Epic Connection',
        spokenLine: 'रामायण के सबसे बड़े योद्धा हनुमान जी... महाभारत में भीम के अहंकार को तोड़ने एक बूढ़े वानर बनकर आए थे!',
        onScreenText: 'रामायण के नायक… महाभारत में!',
        highlightWords: ['महाभारत', 'नायक'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'अर्जुन के रथ पर हनुमान जी क्यों बैठे थे? इसके पीछे रामायण का एक गहरा राज़ छुपा है!',
        onScreenText: 'अर्जुन के रथ पर हनुमान क्यों थे?',
        highlightWords: ['हनुमान', 'क्यों'],
      },
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'जब 10,000 हाथियों की ताक़त रखने वाला भीम... एक वानर की सिर्फ़ पूँछ नहीं हिला सका!',
        onScreenText: 'भीम एक पूँछ तक नहीं हिला सका!',
        highlightWords: ['पूँछ', 'हिला'],
      },
    ],
    ctaLoopLine: 'रामायण और महाभारत के ऐसे ही और रहस्य जानने के लिए फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Hanuman', '#KrishnaArjun', '#RamayanaMahabharata', '#Connection'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'रामायण के सबसे बड़े योद्धा हनुमान जी... महाभारत में भीम के अहंकार को तोड़ने एक बूढ़े वानर बनकर आए थे!',
        onScreenCaption: 'हनुमान और भीम की वो अनोखी मुलाक़ात!',
        captionHighlightWords: ['हनुमान', 'भीम'],
        characters: ['hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Colossal divine Hanuman silhouetted in fiery golden-orange mist',
      },
      {
        label: 'Bheem Failed',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'पवनपुत्र भीम को अपनी ताक़त पर बहुत घमंड था। उन्होंने पूरा ज़ोर लगा दिया, पर बूढ़े वानर की सिर्फ़ पूँछ तक एक इंच नहीं हिला सके।',
        onScreenCaption: '10,000 हाथियों की ताक़त — पूँछ नहीं हिली!',
        captionHighlightWords: ['पूँछ', 'नहीं'],
        characters: ['hanuman'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_right',
        transition: 'dissolve',
        moodTheme: 'kailash_silver',
        cropPreset: 'closeup_center',
        visualFocus: 'Powerful mythic aura of Lord Hanuman amidst swirling embers and dusk clouds',
      },
      {
        label: 'The Promise to Arjun',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'असली रूप दिखाकर हनुमान जी ने बताया कि वे दोनों भाई हैं — और वादा किया कि कुरुक्षेत्र युद्ध में वे अर्जुन के रथ की ध्वजा पर विराजमान रहेंगे!',
        onScreenCaption: 'वादा: अर्जुन के रथ की ध्वजा पर रहेंगे!',
        captionHighlightWords: ['रथ', 'ध्वजा'],
        characters: ['krishna', 'arjun'],
        shotType: 'duo_confrontation',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        visualFocus: 'Krishna and Arjun on majestic golden Kurukshetra chariot at fiery sunset',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'त्रेता युग और द्वापर युग एक ही धागे से जुड़े हैं! फॉलो करें एमबी रहस्य ऐसे ही ऐतिहासिक जुड़ावों के लिए!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — दो युगों का संगम',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['hanuman', 'krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Mystic twilight connection scene across epic skies',
      },
    ],
  },
  {
    storyKey: 'ravana_three_dreams_lanka_secret',
    epic: 'ramayana',
    pillar: 'ancient_knowledge',
    sourceType: 'regional_folk',
    sourceRef: 'Lanka folklore & Classical Retellings',
    title: 'रावण के 3 अधूरे सपने जो दुनिया बदल देते',
    summary: 'मरते वक़्त रावण ने लक्ष्मण को वो 3 अधूरे काम बताए जो अगर वो पूरा कर लेता, तो ज़िंदगी के नियम ही बदल जाते!',
    characters: ['ravana', 'ram', 'lakshman'],
    defaultHookMood: 'twist',
    defaultTheme: 'lanka_obsidian',
    hooks: [
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'मरते वक़्त रावण ने लक्ष्मण को ऐसी 3 बातें बताईं जो इंसान की सोच और ज़िंदगी बदल सकती हैं!',
        onScreenText: 'रावण के 3 अधूरे सपने!',
        highlightWords: ['3', 'अधूरे'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'क्या आप जानते हैं श्री राम ने ख़ुद लक्ष्मण को रावण से ज्ञान लेने क्यों भेजा था?',
        onScreenText: 'राम ने रावण से ज्ञान लेने क्यों भेजा?',
        highlightWords: ['ज्ञान', 'रावण'],
      },
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'रावण समुद्र के पानी को मीठा करना चाहता था और स्वर्ग तक सीढ़ी बनाना चाहता था... पर क्यों?',
        onScreenText: 'स्वर्ग तक सीढ़ी बनाना चाहता था रावण!',
        highlightWords: ['सीढ़ी', 'स्वर्ग'],
      },
    ],
    ctaLoopLine: 'रावण की सबसे बड़ी सीख: अच्छे काम को कल पर मत टालो। फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Ravana', '#ShriRam', '#Ramayana', '#AncientWisdom'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'मरते वक़्त रावण ने लक्ष्मण को ऐसी 3 बातें बताईं जो इंसान की सोच और ज़िंदगी बदल सकती हैं!',
        onScreenCaption: 'मरते वक़्त रावण का आख़िरी ज्ञान!',
        captionHighlightWords: ['आख़िरी', 'ज्ञान'],
        characters: ['ravana', 'hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_center',
        visualFocus: 'Volcanic twilight silhouette above Lanka fortress cliffs and glowing smoke',
      },
      {
        label: 'Ram Sent Lakshman',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'श्री राम जानते थे कि रावण महान ज्ञानी था। इसलिए उन्होंने लक्ष्मण से कहा — उसके सिर नहीं, पैरों की तरफ़ खड़े होकर राजनीति और जीवन का ज्ञान लो।',
        onScreenCaption: 'श्री राम: "उसके पैरों की तरफ़ खड़े होकर ज्ञान लो"',
        captionHighlightWords: ['पैरों', 'ज्ञान'],
        characters: ['ram', 'lakshman'],
        shotType: 'establishing_wide',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Serene noble Lord Ram at golden twilight dusk holding Kodanda bow',
      },
      {
        label: 'The Golden Lesson',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'रावण ने कहा — शुभस्य शीघ्रम! अच्छा काम जितनी जल्दी हो सके कर लो, और बुरा काम हमेशा कल पर टालो। मैंने ठीक उल्टा किया, इसलिए आज यह दिन देख रहा हूँ।',
        onScreenCaption: 'रावण का मंत्र: "अच्छा काम कभी कल पर मत टालो!"',
        captionHighlightWords: ['अच्छा', 'कल'],
        characters: ['ram'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Dramatic calm gaze of Lord Ram amidst drifting ash and dawn rays',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'ज्ञान जहाँ से मिले ले लेना चाहिए। फॉलो करें एमबी रहस्य रोज़ नए ज्ञान और रहस्यों के लिए!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Wide golden horizon symbolizing timeless dharma wisdom',
      },
    ],
  },
  {
    storyKey: 'ashwatthama_immortal_curse_secret',
    epic: 'mahabharata',
    pillar: 'mystery',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Sauptika Parva (Ch. 16)',
    title: 'श्री कृष्ण ने अश्वत्थामा को मौत क्यों नहीं दी?',
    summary: 'सबसे बड़ा पाप करने के बाद भी श्री कृष्ण ने अश्वत्थामा को मौत के बजाय 3,000 साल अकेले भटकने का श्राप क्यों दिया?',
    characters: ['ashwatthama', 'krishna', 'arjun'],
    defaultHookMood: 'strange',
    defaultTheme: 'lanka_obsidian',
    hooks: [
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'मौत देने के बजाय श्री कृष्ण ने अश्वत्थामा के माथे की मणि निकालकर उसे 3,000 साल का सबसे दर्दनाक श्राप क्यों दिया?',
        onScreenText: 'मौत नहीं — 3,000 साल का ज़िंदा श्राप!',
        highlightWords: ['3,000', 'श्राप'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'क्या महाभारत का सबसे श्रापित योद्धा आज भी किसी जंगल के अँधेरे में घूम रहा है?',
        onScreenText: 'क्या अश्वत्थामा आज भी ज़िंदा है?',
        highlightWords: ['अश्वत्थामा', 'ज़िंदा'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'उस आख़िरी रात जब पांडवों के सोते हुए पुत्रों की हत्या हुई — तब श्री कृष्ण ने अपनी सारी दया छोड़ दी।',
        onScreenText: 'जब श्री कृष्ण ने अपनी दया छोड़ दी!',
        highlightWords: ['दया', 'छोड़'],
      },
    ],
    ctaLoopLine: 'धर्म की सबसे बड़ी सीख — फॉलो करें एमबी रहस्य ऐसे ही अनसुने रहस्यों के लिए!',
    hashtags: ['#MBRahasya', '#Ashwatthama', '#Krishna', '#Chiranjeevi', '#Mahabharata'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'मौत देने के बजाय श्री कृष्ण ने अश्वत्थामा के माथे की मणि निकालकर उसे 3,000 साल का सबसे दर्दनाक श्राप क्यों दिया?',
        onScreenCaption: 'मौत नहीं — 3,000 साल का दर्दनाक श्राप!',
        captionHighlightWords: ['3,000', 'श्राप'],
        characters: ['ashwatthama', 'krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Storm-lit fierce warrior face framed by glowing crimson ember scar',
      },
      {
        label: 'Confrontation',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'बिना ग़लती के अर्जुन के छोटे पुत्रों और परीक्षित के गर्भ पर ब्रह्मशिरा अस्त्र छोड़कर अश्वत्थामा ने मानवता की सबसे बड़ी सीमा तोड़ दी थी।',
        onScreenCaption: 'अश्वत्थामा ने तोड़ दी मानवता की सीमा!',
        captionHighlightWords: ['सीमा', 'अश्वत्थामा'],
        characters: ['arjun'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_left',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Arjun angry tense stance holding Gandiva bow amidst fiery ash storm',
      },
      {
        label: 'The Curse',
        role: 'reveal',
        hookShift: true,
        durationSec: 11,
        narrationLine: 'श्री कृष्ण ने कहा — मौत तो तेरे लिए आसान सज़ा होगी! तू बिना किसी सहारे के, भूखा और अकेला, घोर जंगलों में भटकता रहेगा जब तक कलियुग नहीं बदलता।',
        onScreenCaption: 'श्री कृष्ण का श्राप: "अकेला भटकता रहेगा!"',
        captionHighlightWords: ['भटकता', 'श्राप'],
        characters: ['krishna'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_center',
        visualFocus: 'Stern righteous gaze of Lord Krishna radiating celestial thunder light',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'हर कर्म का हिसाब इसी धरती पर होता है। ऐसे ही रहस्यों के लिए फॉलो करें एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna', 'arjun'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'full',
        visualFocus: 'Wide twilight battlefield drifting into quiet dusk embers',
      },
    ],
  },
  {
    storyKey: 'hanuman_sun_fruit_story_fact',
    epic: 'ramayana',
    pillar: 'hidden_fact',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Kishkindha & Sundara Kanda',
    title: 'हनुमानजी के नाम का असली रहस्य — आप नहीं जानते!',
    summary: 'बाल हनुमान का असली नाम हनुमान नहीं था! इंद्र के वज्र और सूर्य की कहानी ने कैसे दिया उन्हें यह नाम?',
    characters: ['hanuman', 'surya', 'indra'],
    defaultHookMood: 'question',
    defaultTheme: 'ayodhya_dawn',
    hooks: [
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'क्या आपको पता है बचपन में हनुमानजी का नाम हनुमान नहीं था? उनका असली नाम सुनकर हैरान रह जाओगे!',
        onScreenText: 'हनुमानजी का असली नाम क्या था?',
        highlightWords: ['असली', 'नाम'],
      },
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'एक छोटा बालक सीधा सूरज निगलने उड़ चला — और घबराकर देवराज इंद्र को वज्र चलाना पड़ा!',
        onScreenText: 'सूरज निगलने उड़ चले बाल हनुमान!',
        highlightWords: ['सूरज', 'निगलने'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'एक चोट से उन्हें नाम मिला हनुमान — और उसी दिन सभी देवताओं ने उन्हें वो शक्तियाँ दीं जो रावण से भी बड़ी थीं!',
        onScreenText: 'एक चोट ने दिया उनका नाम और शक्तियाँ!',
        highlightWords: ['नाम', 'शक्तियाँ'],
      },
    ],
    ctaLoopLine: 'जय बजरंगबली कमेंट करें और ऐसे ही शुद्ध वाल्मीकि तथ्यों के लिए फॉलो करें एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Hanuman', '#Bajrangbali', '#ValmikiRamayana', '#HiddenFact'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'क्या आपको पता है बचपन में हनुमानजी का नाम हनुमान नहीं था? उनका असली नाम था — मारुति!',
        onScreenCaption: 'बचपन में उनका नाम था — मारुति!',
        captionHighlightWords: ['मारुति', 'नाम'],
        characters: ['hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_top',
        visualFocus: 'Radiant Lord Hanuman hovering gloriously against blazing sunrise clouds',
      },
      {
        label: 'Setup',
        role: 'setup',
        hookShift: false,
        durationSec: 11,
        narrationLine: 'एक सुबह उगते लाल सूरज को मीठा फल समझकर वो आसमान में उड़ गए! जब वो सूरज तक पहुँचे तो घबराकर इंद्र ने अपना वज्र उनकी ठोड़ी पर दे मारा।',
        onScreenCaption: 'इंद्र के वज्र से उनकी हनु (ठोड़ी) टूट गई',
        captionHighlightWords: ['हनु', 'वज्र'],
        characters: ['hanuman', 'indra'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_right',
        transition: 'dissolve',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_center',
        visualFocus: 'Dramatic golden lightning glowing beside towering silhouette of Hanuman',
      },
      {
        label: 'Reveal',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'संस्कृत में "हनु" का मतलब होता है ठोड़ी! उसी दिन से मारुति कहलाए "हनुमान", और पवन देव की नाराज़गी दूर करने सभी देवताओं ने उन्हें असीमित वरदान दिए।',
        onScreenCaption: '"हनु" = ठोड़ी! उसी दिन से कहलाए हनुमान',
        captionHighlightWords: ['हनुमान', 'हनु'],
        characters: ['hanuman'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Colossal gleaming golden Hanuman radiating calm invincible divine strength',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'जय बजरंगबली कमेंट करो और रोज़ नए तथ्यों के लिए फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'जय बजरंगबली — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['hanuman'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Majestic twilight horizon with glowing saffron sky',
      },
    ],
  },
  {
    storyKey: 'vibhishan_golden_lanka_secret',
    epic: 'ramayana',
    pillar: 'hidden_fact',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Yuddha Kanda (Ch. 18)',
    title: 'विभीषण को श्री राम ने युद्ध से पहले ही राजा क्यों बनाया?',
    summary: 'रावण अभी ज़िंदा था और युद्ध शुरू भी नहीं हुआ था — फिर भी श्री राम ने समुद्र किनारे विभीषण का राज्याभिषेक कर दिया था!',
    characters: ['ram', 'vibhishan', 'hanuman'],
    defaultHookMood: 'question',
    defaultTheme: 'dandaka_mist',
    hooks: [
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'रावण अभी ज़िंदा था और युद्ध शुरू भी नहीं हुआ था... फिर भी श्री राम ने विभीषण को लंका का राजा क्यों घोषित कर दिया?',
        onScreenText: 'युद्ध से पहले ही विभीषण राजा कैसे?',
        highlightWords: ['पहले', 'राजा'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'हर कोई विभीषण को गद्दार कहता है... पर श्री राम ने उसी के लिए इतना बड़ा वादा क्यों किया?',
        onScreenText: 'विभीषण गद्दार था या धर्म-रक्षक?',
        highlightWords: ['धर्म-रक्षक', 'विभीषण'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'श्री राम ने सबसे पहले विभीषण को वो सच बोला था जो उनका नेतृत्व स्तर दिखाता है!',
        onScreenText: 'श्री राम का बड़ा निर्णय समुद्र किनारे!',
        highlightWords: ['बड़ा', 'निर्णय'],
      },
    ],
    ctaLoopLine: 'धर्म और नेतृत्व के ऐसे ही अनसुने रहस्यों के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Vibhishan', '#ShriRam', '#Ramayana', '#Dharma'],
    scenes: [
      {
        label: 'Hook',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'रावण अभी ज़िंदा था और युद्ध शुरू भी नहीं हुआ था... फिर भी श्री राम ने समुद्र किनारे विभीषण को लंका का राजा क्यों बना दिया?',
        onScreenCaption: 'युद्ध से पहले ही विभीषण का राज्याभिषेक!',
        captionHighlightWords: ['पहले', 'राज्याभिषेक'],
        characters: ['ram', 'vibhishan'],
        shotType: 'establishing_wide',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dandaka_mist',
        cropPreset: 'full',
        visualFocus: 'Noble Lord Ram standing at dawn ocean mist with radiant quiet authority',
      },
      {
        label: 'Setup',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'सुग्रीव को शंका थी कि विभीषण जासूस हो सकता है। पर हनुमानजी ने समझाया कि वो धर्म के लिए आया है, लालच के लिए नहीं।',
        onScreenCaption: 'हनुमानजी ने दिया विभीषण का साथ!',
        captionHighlightWords: ['साथ', 'हनुमानजी'],
        characters: ['hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Calm wise expression of Lord Hanuman overlooking turbulent twilight sea',
      },
      {
        label: 'Reveal',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'तभी श्री राम ने लक्ष्मण से समुद्र का जल मँगवाया और कहा — अगर रावण आज शरण में आ भी जाए, तो भी मैंने विभीषण को लंका दे दी, उसे मैं अयोध्या का राजा बना दूँगा!',
        onScreenCaption: '"मेरे लिए शरण और धर्म सबसे ऊपर हैं!"',
        captionHighlightWords: ['शरण', 'धर्म'],
        characters: ['ram'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_center',
        visualFocus: 'Radiant serene portrait of Lord Ram in glowing sunrise light',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'ऐसे ही सच्चे नेतृत्व क्षणों के लिए फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रामायण ज्ञान',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dandaka_mist',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Golden forest horizon with calm morning rays',
      },
    ],
  },
  {
    storyKey: 'abhimanyu_chakravyuha_unfair_death',
    epic: 'mahabharata',
    pillar: 'untold_story',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Drona Parva (Ch. 35–49)',
    title: 'अभिमन्यु को अकेला 7 महारथियों ने क्यों मारा?',
    summary: '16 साल के अभिमन्यु ने अकेले चक्रव्यूह के 6 द्वार तोड़ दिए थे — फिर युद्ध के सारे नियम तोड़कर उसकी हत्या कैसे हुई?',
    characters: ['abhimanyu', 'arjun', 'krishna'],
    defaultHookMood: 'emotional',
    defaultTheme: 'kurukshetra_ember',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: '16 साल का एक योद्धा जिसने 7 महारथियों के पसीने छुड़ा दिए... और जब उन्हें हार दिखी तो उन्होंने सारे धर्म तोड़ दिए!',
        onScreenText: '16 साल का योद्धा बनाम 7 महारथी!',
        highlightWords: ['16', 'महारथी'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'क्या आपको पता है अभिमन्यु चक्रव्यूह से बाहर निकलने का रास्ता नहीं जानता था... पर फिर भी उसने अंदर घुसने का फैसला क्यों लिया?',
        onScreenText: 'बाहर निकलना नहीं आता था — फिर भी क्यों घुसा?',
        highlightWords: ['क्यों', 'घुसा'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'चक्रव्यूह में अभिमन्यु के पीछे-पीछे पांडव क्यों नहीं जा पाए? किसने रोक दिया था उन्हें?',
        onScreenText: 'पांडवों को दरवाज़े पर किसने रोका?',
        highlightWords: ['किसने', 'रोका'],
      },
    ],
    ctaLoopLine: 'वीर अभिमन्यु को नमन करने के लिए कमेंट में "नमन" लिखो और फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Abhimanyu', '#Chakravyuha', '#Mahabharata', '#Kurukshetra'],
    scenes: [
      {
        label: 'Hook — The Teen Warrior',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: '16 साल का एक योद्धा जिसने 7 महारथियों के पसीने छुड़ा दिए... और जब उन्हें हार दिखी तो उन्होंने सारे धर्म तोड़ दिए!',
        onScreenCaption: '16 साल का अभिमन्यु बनाम 7 महारथी!',
        captionHighlightWords: ['अभिमन्यु', 'महारथी'],
        characters: ['abhimanyu'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_top',
        visualFocus: 'Fearless young armored warrior Abhimanyu encircled by swirling golden battlefield dust',
      },
      {
        label: 'Setup — Trapped Inside',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: '13वें दिन कृष्ण और अर्जुन को दूर ले जाया गया था। युधिष्ठिर की इज़्ज़त बचाने के लिए अभिमन्यु अकेले ही चक्रव्यूह में कूद पड़ा — पर जयद्रथ ने दरवाज़ा बंद कर दिया!',
        onScreenCaption: 'जयद्रथ ने बंद कर दिया चक्रव्यूह का द्वार!',
        captionHighlightWords: ['जयद्रथ', 'द्वार'],
        characters: ['abhimanyu', 'arjun'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_right',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Concentric formation of shadows closing around young bronze-armored archer',
      },
      {
        label: 'Mystery — Breaking All Rules',
        role: 'mystery',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'द्रोण, कर्ण, दुर्योधन और शकुनि तक अभिमन्यु के बाणों से घबरा गए। तब द्रोण ने कहा — इसका धनुष पीछे से काट दो, सीधी लड़ाई में कोई इसे नहीं हरा सकता!',
        onScreenCaption: 'सीधी लड़ाई में नहीं हरा सके — पीछे से वार!',
        captionHighlightWords: ['नहीं', 'पीछे'],
        characters: ['abhimanyu'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'detail_zoom',
        visualFocus: 'Glowing broken chariot wheel raised like a fierce shield amidst swirling embers',
      },
      {
        label: 'Reveal — The Final Stand',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'रथ टूटा, धनुष टूटा, फिर भी अभिमन्यु ने रथ का पहिया उठाकर आखिरी साँस तक युद्ध किया। इसी एक अधर्म ने महाभारत के सारे नियम हमेशा के लिए खत्म कर दिए!',
        onScreenCaption: 'अभिमन्यु की मौत ने बदल दिया पूरा युद्ध!',
        captionHighlightWords: ['पूरा', 'युद्ध'],
        characters: ['abhimanyu', 'krishna'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        visualFocus: 'Dramatic fiery sunset silhouette of fallen chariot wheel and mourning sky',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 8,
        narrationLine: 'अभिमन्यु की वीरता को नमन! ऐसी ही अनसुनी कथाओं के लिए फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['arjun', 'krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Wide somber twilight Kurukshetra battlefield with golden embers drifting',
      },
    ],
  },
  {
    storyKey: 'bhishma_58_days_bed_of_arrows',
    epic: 'mahabharata',
    pillar: 'secret_event',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Bhishma & Anushasana Parva',
    title: 'भीष्म पितामह 58 दिन तक बाणों की सेज पर क्यों ज़िंदा रहे?',
    summary: 'इच्छा मृत्यु के वरदान के बावजूद भीष्म ने 58 दिन तक दर्द में जीना क्यों चुना? उनका आखिरी कर्म क्या था?',
    characters: ['bhishma', 'arjun', 'krishna'],
    defaultHookMood: 'strange',
    defaultTheme: 'kailash_silver',
    hooks: [
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'पूरा शरीर तीरों से छलनी था, फिर भी भीष्म पितामह 58 दिन तक ज़िंदा रहे... आखिर वो किस दिन का इंतज़ार कर रहे थे?',
        onScreenText: '58 दिन बाणों की सेज पर ज़िंदा!',
        highlightWords: ['58', 'बाणों'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'जब अर्जुन ने भीष्म पर आखिरी बाण चलाकर उन्हें गिराया, तो पूरे कुरुक्षेत्र में शांति छा गई — दोनों सेनाएँ रोने लगी थीं।',
        onScreenText: 'जब दोनों सेनाएँ रोने लगी थीं!',
        highlightWords: ['दोनों', 'रोने'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'भीष्म के पास इच्छा मृत्यु का वरदान था... फिर उन्होंने तुरंत प्राण क्यों नहीं त्यागे?',
        onScreenText: 'इच्छा मृत्यु थी — फिर भी दर्द क्यों चुना?',
        highlightWords: ['दर्द', 'चुना'],
      },
    ],
    ctaLoopLine: 'भीष्म पितामह की निष्ठा को नमन। फॉलो करो एमबी रहस्य रोज़ नए महाभारत तथ्यों के लिए!',
    hashtags: ['#MBRahasya', '#BhishmaPitamah', '#Mahabharata', '#IchhaMrityu', '#Kurukshetra'],
    scenes: [
      {
        label: 'Hook — Bed of Arrows',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'पूरा शरीर तीरों से छलनी था, फिर भी भीष्म पितामह 58 दिन तक ज़िंदा रहे... आखिर वो किस दिन का इंतज़ार कर रहे थे?',
        onScreenCaption: '58 दिन तक बाणों की सेज पर क्यों रहे?',
        captionHighlightWords: ['58', 'बाणों'],
        characters: ['bhishma'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kailash_silver',
        cropPreset: 'closeup_top',
        visualFocus: 'Elder silver-bearded warrior Bhishma resting serenely under pale moonlight and silver aura',
      },
      {
        label: 'Setup — Arjun Pillow of Arrows',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: '10वें दिन शिखंडी के पीछे से अर्जुन के बाणों ने पितामह को धरती से ऊपर तीरों पर टिका दिया। उनका सिर झुका तो अर्जुन ने तुरंत 3 बाण मारकर तकिया बना दिया।',
        onScreenCaption: 'अर्जुन ने 3 बाणों से बनाया पितामह का तकिया!',
        captionHighlightWords: ['3', 'तकिया'],
        characters: ['bhishma', 'arjun'],
        shotType: 'duo_confrontation',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Arjun bowing reverently beside fallen elder warrior amidst twilight dust',
      },
      {
        label: 'Mystery — Why Wait 58 Days',
        role: 'mystery',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'पितामह के पास इच्छा मृत्यु का वरदान था, पर दक्षिणायन में वो शरीर नहीं छोड़ना चाहते थे। वो उत्तरायण के पहले सूर्योदय की प्रतीक्षा कर रहे थे।',
        onScreenCaption: 'इंतज़ार था उत्तरायण के पहले सूर्योदय का!',
        captionHighlightWords: ['उत्तरायण', 'सूर्योदय'],
        characters: ['bhishma'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'pan_left',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'closeup_top',
        visualFocus: 'Calm radiant gaze of Bhishma illuminated by silver dawn rays',
      },
      {
        label: 'Reveal — The Final Wisdom',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'इन्हीं 58 दिनों में भीष्म ने युधिष्ठिर और कृष्ण की मौजूदगी में राजधर्म, मोक्ष और विष्णुसहस्रनाम का ज्ञान दिया — और हस्तिनापुर को सुरक्षित देखकर ही प्राण त्यागे।',
        onScreenCaption: 'यहीं दिया था विष्णुसहस्रनाम का ज्ञान!',
        captionHighlightWords: ['विष्णुसहस्रनाम', 'ज्ञान'],
        characters: ['bhishma', 'krishna'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Krishna standing softly beside wise elder Bhishma as golden sunrise breaks clouds',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'अपने वचन के लिए आखिरी साँस तक डटने वाले पितामह को नमन! फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — असली महाभारत',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['bhishma'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Peaceful silver-gold sunrise horizon above quiet sacred battlefield',
      },
    ],
  },
  {
    storyKey: 'kunti_karna_secret_river_meeting',
    epic: 'mahabharata',
    pillar: 'untold_story',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Udyoga Parva (Ch. 144–146)',
    title: 'युद्ध से पहले कुंती ने कर्ण से क्या भीख माँगी?',
    summary: 'जब कुंती पहली बार गंगा किनारे अपने बड़े बेटे कर्ण के पास गईं — तो कर्ण ने उन्हें ऐसा क्या वचन दिया जिसने युद्ध का फैसला कर दिया?',
    characters: ['karna', 'arjun', 'krishna'],
    defaultHookMood: 'emotional',
    defaultTheme: 'kurukshetra_ember',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'पूरी ज़िंदगी जिस माँ ने कर्ण को अपनाया नहीं... युद्ध से ठीक पहले वही गंगा किनारे उससे अपने 5 बेटों की भीख माँगने आई थी!',
        onScreenText: 'गंगा किनारे कुंती की सबसे बड़ी भीख!',
        highlightWords: ['सबसे', 'भीख'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'कर्ण के एक वचन ने चारों पांडवों — युधिष्ठिर, भीम, नकुल और सहदेव — को युद्ध में ज़िंदा छोड़ दिया था!',
        onScreenText: 'कर्ण ने 4 पांडवों की जान क्यों बख्शी?',
        highlightWords: ['4', 'जान'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'अगर कर्ण जानता था कि अर्जुन उसका छोटा भाई है... तो फिर वो उससे मरने-मारने पर क्यों उतर आया?',
        onScreenText: 'भाई जानकर भी अर्जुन से युद्ध क्यों?',
        highlightWords: ['अर्जुन', 'युद्ध'],
      },
    ],
    ctaLoopLine: 'दानवीर कर्ण के इस दर्द और वचन के लिए कमेंट में "नमन" लिखो और फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Karna', '#Kunti', '#Mahabharata', '#Suryaputra'],
    scenes: [
      {
        label: 'Hook — Riverbank Meeting',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'पूरी ज़िंदगी जिस माँ ने कर्ण को अपनाया नहीं... युद्ध से ठीक पहले वही गंगा किनारे उससे अपने 5 बेटों की भीख माँगने आई थी!',
        onScreenCaption: 'युद्ध से पहले गंगा किनारे अनोखी मुलाक़ात!',
        captionHighlightWords: ['गंगा', 'अनोखी'],
        characters: ['karna'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_top',
        visualFocus: 'Emotional stoic Karna praying beside blazing amber sunrise river',
      },
      {
        label: 'Setup — Mother Reveal',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'कुंती ने रोते हुए कहा — पुत्र, तू राधा का नहीं, मेरा बेटा है! मेरे साथ आजा, तुझे हस्तिनापुर का सम्राट बनाया जाएगा।',
        onScreenCaption: '"तू मेरा बेटा है — मेरे साथ आजा!"',
        captionHighlightWords: ['मेरे', 'बेटा'],
        characters: ['karna', 'krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Karna noble tearful composure bathed in deep crimson dawn glow',
      },
      {
        label: 'Reveal — Karna Reply',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'कर्ण ने दुर्योधन की दोस्ती को माँ के रक्त से ऊपर रखा। पर उसने एक वचन दिया — माँ, मैं अर्जुन के सिवा तेरे किसी और बेटे को नहीं मारूँगा!',
        onScreenCaption: 'वचन: "अर्जुन के सिवा किसी बेटे को नहीं मारूँगा"',
        captionHighlightWords: ['किसी', 'वचन'],
        characters: ['karna', 'arjun'],
        shotType: 'duo_confrontation',
        cameraMotion: 'pan_right',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Silhouette of Karna and Arjun poised across stormy golden horizon',
      },
      {
        label: 'Twist — Always 5 Sons',
        role: 'twist',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'कर्ण मुस्कुराकर बोला — आज से या तो अर्जुन बचेगा या मैं। चाहे जो भी हो, तेरे 5 पुत्र हमेशा ज़िंदा रहेंगे!',
        onScreenCaption: '"तेरे 5 पुत्र हमेशा ज़िंदा रहेंगे!"',
        captionHighlightWords: ['5', 'हमेशा'],
        characters: ['karna'],
        shotType: 'hero_portrait',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        visualFocus: 'Suryaputra Karna illuminated by blazing solar halo against river mist',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'दोस्ती और दान का सबसे बड़ा प्रतीक — कर्ण! फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — अनसुनी कथाएँ',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['karna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Wide glowing orange sunrise reflecting on tranquil sacred river',
      },
    ],
  },
  {
    storyKey: 'draupadi_akshay_patra_durvasa_test',
    epic: 'mahabharata',
    pillar: 'hidden_fact',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Vana Parva (Ch. 262–263)',
    title: 'चावल के 1 दाने से कृष्ण ने पांडवों को कैसे बचाया?',
    summary: 'जब दुर्योधन ने दुर्वासा ऋषि को 10,000 शिष्यों के साथ भेज दिया — तब कृष्ण ने सिर्फ एक चावल के दाने से पूरा श्राप रोक दिया!',
    characters: ['draupadi', 'krishna'],
    defaultHookMood: 'question',
    defaultTheme: 'dwarka_sapphire',
    hooks: [
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: '10,000 भूखे ऋषि और रसोई में सिर्फ 1 चावल का दाना... कृष्ण ने एक मिनट में पांडवों को श्राप से कैसे बचाया?',
        onScreenText: 'सिर्फ 1 दाने से 10,000 ऋषि तृप्त!',
        highlightWords: ['1', 'दाने'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'दुर्योधन की वो सबसे चालाक योजना जिसमें बिना हथियार उठाए पांडवों को खत्म करने की साज़िश थी!',
        onScreenText: 'बिना हथियार के पांडवों पर हमला!',
        highlightWords: ['पांडवों', 'हमला'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'हर मुश्किल में जब सारे रास्ते बंद हो गए, तब द्रौपदी की एक पुकार पर श्री कृष्ण खुद चले आए।',
        onScreenText: 'द्रौपदी की एक पुकार पर आए कृष्ण!',
        highlightWords: ['पुकार', 'कृष्ण'],
      },
    ],
    ctaLoopLine: 'जय श्री कृष्ण कमेंट करो और रोज़ ऐसे ही चमत्कारी रहस्यों के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Krishna', '#Draupadi', '#AkshayPatra', '#Mahabharata'],
    scenes: [
      {
        label: 'Hook — One Grain',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: '10,000 भूखे ऋषि और रसोई में सिर्फ 1 चावल का दाना... कृष्ण ने एक मिनट में पांडवों को श्राप से कैसे बचाया?',
        onScreenCaption: '1 चावल के दाने का चमत्कार!',
        captionHighlightWords: ['दाने', 'चमत्कार'],
        characters: ['draupadi', 'krishna'],
        shotType: 'duo_confrontation',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_top',
        visualFocus: 'Radiant Lord Krishna calmly comforting distressed Queen Draupadi in cosmic blue firelight',
      },
      {
        label: 'Setup — Durvasa Trap',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'वनवास में पांडवों के पास अक्षय पात्र था, जो द्रौपदी के खाने के बाद खाली हो जाता था। दुर्योधन ने जान-बूझकर तभी दुर्वासा ऋषि को 10,000 शिष्यों के साथ भोज पर भेज दिया!',
        onScreenCaption: 'अक्षय पात्र खाली — और 10,000 ऋषि द्वार पर!',
        captionHighlightWords: ['खाली', '10,000'],
        characters: ['draupadi'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Regal Draupadi framed by glowing ember shadows beside sacred empty brass vessel',
      },
      {
        label: 'Reveal — Krishna Eats One Grain',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'द्रौपदी ने कृष्ण को पुकारा। कृष्ण ने कहा मुझे बहुत भूख लगी है! बर्तन के किनारे चिपका सिर्फ एक साग का दाना खाकर उन्होंने कहा — विश्व तृप्त हो!',
        onScreenCaption: '1 दाना खाकर बोले: "विश्व तृप्त हो!"',
        captionHighlightWords: ['विश्व', 'तृप्त'],
        characters: ['krishna'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Luminous blue cosmic aura of Lord Krishna radiating peaceful golden ripples',
      },
      {
        label: 'Twist — The Rishis Flee',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'अगले ही पल नदी में स्नान करते 10,000 ऋषियों का पेट इतना भर गया कि वो डरकर बिना कुछ कहे वापस भाग गए!',
        onScreenCaption: 'सारे 10,000 ऋषियों का पेट भर गया!',
        captionHighlightWords: ['10,000', 'भर'],
        characters: ['krishna', 'draupadi'],
        shotType: 'hero_portrait',
        cameraMotion: 'pan_right',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Lord Krishna serene knowing smile beneath starry sapphire night sky',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'भक्ति और प्रेम का एक दाना पूरे ब्रह्मांड से बड़ा है! फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'जय श्री कृष्ण — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Peaceful twilight forest glowing with sacred fireflies and indigo dusk',
      },
    ],
  },
  {
    storyKey: 'krishna_duryodhana_narayani_sena_choice',
    epic: 'mahabharata',
    pillar: 'ancient_knowledge',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Udyoga Parva (Ch. 7)',
    title: 'अर्जुन ने कृष्ण की 10,000 सेना क्यों नहीं चुनी?',
    summary: 'द्वारका में जब दुर्योधन और अर्जुन दोनों मदद माँगने पहुँचे — तो एक ने सेना माँगी और दूसरे ने निहत्थे कृष्ण। इसी एक फैसले ने युद्ध लिख दिया!',
    characters: ['krishna', 'arjun', 'duryodhana'],
    defaultHookMood: 'twist',
    defaultTheme: 'dwarka_sapphire',
    hooks: [
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'एक तरफ थी दुनिया की सबसे खतरनाक नारायणी सेना... और दूसरी तरफ निहत्थे कृष्ण! दुर्योधन खुश होकर सेना ले गया — पर उसकी सबसे बड़ी गलती वहीं थी!',
        onScreenText: 'दुर्योधन की सबसे बड़ी गलती द्वारका में!',
        highlightWords: ['सबसे', 'गलती'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'दुर्योधन पहले पहुँचा था, फिर भी कृष्ण ने अर्जुन को पहले क्यों चुना?',
        onScreenText: 'पहले दुर्योधन आया — चुना अर्जुन को क्यों?',
        highlightWords: ['अर्जुन', 'क्यों'],
      },
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'जीवन की सबसे बड़ी सीख — दुर्योधन ने संसाधन चुने और अर्जुन ने मार्गदर्शक!',
        onScreenText: 'संसाधन बनाम मार्गदर्शक — जीत किसकी है?',
        highlightWords: ['मार्गदर्शक', 'जीत'],
      },
    ],
    ctaLoopLine: 'आप किसको चुनते — सेना या सारथी? कमेंट में लिखो और फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Krishna', '#Arjun', '#Duryodhana', '#MindsetLesson'],
    scenes: [
      {
        label: 'Hook — The Choice',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'एक तरफ थी दुनिया की सबसे खतरनाक नारायणी सेना... और दूसरी तरफ निहत्थे कृष्ण! दुर्योधन खुश होकर सेना ले गया — पर उसकी सबसे बड़ी गलती वहीं थी!',
        onScreenCaption: 'नारायणी सेना बनाम निहत्थे कृष्ण!',
        captionHighlightWords: ['निहत्थे', 'कृष्ण'],
        characters: ['krishna', 'duryodhana'],
        shotType: 'duo_confrontation',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_top',
        visualFocus: 'Imperial Dwarka chamber with Krishna serene beside shadow-lit ambitious Duryodhana',
      },
      {
        label: 'Setup — Head vs Feet',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'कृष्ण सो रहे थे। दुर्योधन घमंड से उनके सिरहाने बैठा, और अर्जुन हाथ जोड़कर उनके पैरों के पास। आँख खुलते ही कृष्ण की पहली नज़र अर्जुन पर पड़ी!',
        onScreenCaption: 'पहली नज़र अर्जुन पर — अहंकार हार गया!',
        captionHighlightWords: ['अर्जुन', 'अहंकार'],
        characters: ['krishna', 'arjun'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_center',
        visualFocus: 'Cosmic portrait of Lord Krishna awakening with warm golden knowing eyes',
      },
      {
        label: 'Reveal — The Offer',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'कृष्ण ने कहा — एक तरफ मेरी नारायणी सेना, दूसरी तरफ मैं अकेला बिना हथियार उठाए। छोटा होने के नाते अर्जुन ने पहले माँगा — मुझे सिर्फ आप चाहिए केशव!',
        onScreenCaption: '"मुझे सेना नहीं — सिर्फ आप चाहिए केशव!"',
        captionHighlightWords: ['आप', 'केशव'],
        characters: ['krishna', 'arjun'],
        shotType: 'hero_portrait',
        cameraMotion: 'pan_right',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Arjun bowing humbly before Krishna amidst glowing golden chariot light',
      },
      {
        label: 'Twist — The Real Lesson',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'दुर्योधन मन ही मन हँसा कि अर्जुन बेवकूफ है। पर उसे नहीं पता था — जिसके पास सही दिशा दिखाने वाला गुरु हो, वो बड़ी से बड़ी सेना को हरा देता है!',
        onScreenCaption: 'जहाँ कृष्ण हैं, वहीं जीत है!',
        captionHighlightWords: ['कृष्ण', 'जीत'],
        characters: ['krishna', 'arjun'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Golden chariot bathed in celestial sapphire rays overlooking epic dusk sky',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'ऐसे ही शक्तिशाली महाभारत पाठों के लिए फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — महाकाव्य ज्ञान',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Serene moonlit ocean skyline glowing behind Dwarka golden silhouettes',
      },
    ],
  },
  {
    storyKey: 'ekalavya_thumb_drona_real_reason',
    epic: 'mahabharata',
    pillar: 'mystery',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Adi Parva (Ch. 131–132)',
    title: 'द्रोणाचार्य ने एकलव्य का अंगूठा क्यों माँगा?',
    summary: 'क्या द्रोण ने सिर्फ भेदभाव से एकलव्य का अंगूठा माँगा था — या इसके पीछे एक राजनीतिक और सुरक्षा का बड़ा राज़ था?',
    characters: ['arjun', 'krishna'],
    defaultHookMood: 'question',
    defaultTheme: 'dandaka_mist',
    hooks: [
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'जिस एकलव्य ने बिना गुरु के सिर्फ मिट्टी की मूर्ति देखकर अर्जुन को पीछे छोड़ दिया... द्रोण ने उसका अंगूठा सिर्फ पक्षपात में माँगा या कोई और राज़ था?',
        onScreenText: 'एकलव्य का अंगूठा — असली वजह क्या थी?',
        highlightWords: ['असली', 'वजह'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'बहुत कम लोग जानते हैं कि एकलव्य का पिता निषादराज जरासंध का सेनापति था — और इसलिए हस्तिनापुर को सबसे बड़ा खतरा था!',
        onScreenText: 'एकलव्य जरासंध के सेनापति का बेटा था!',
        highlightWords: ['सेनापति', 'एकलव्य'],
      },
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'एक ऐसा शिष्य जिसने एक पल में अपना अंगूठा काटकर दे दिया — और फिर भी इतिहास में महान धनुर्धर कहलाया।',
        onScreenText: 'एक पल में अंगूठा काट दिया!',
        highlightWords: ['अंगूठा', 'काट'],
      },
    ],
    ctaLoopLine: 'आपकी राय क्या है — द्रोण सही थे या गलत? कमेंट करो और फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Ekalavya', '#Dronacharya', '#Arjun', '#MahabharataFacts'],
    scenes: [
      {
        label: 'Hook — Silent Archer',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'जिस एकलव्य ने बिना गुरु के सिर्फ मिट्टी की मूर्ति देखकर अर्जुन को पीछे छोड़ दिया... द्रोण ने उसका अंगूठा सिर्फ पक्षपात में माँगा या कोई और राज़ था?',
        onScreenCaption: 'एकलव्य का अंगूठा — असली सच सुनो!',
        captionHighlightWords: ['असली', 'सच'],
        characters: ['arjun'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_top',
        visualFocus: 'Solemn archer silhouette inside misty emerald ancient forest clearing',
      },
      {
        label: 'Setup — Seven Arrows',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'जब अर्जुन ने देखा कि एक कुत्ते का मुँह बिना चोट पहुँचाए 7 तीरों से बंद कर दिया गया है, तो अर्जुन चौंक गए — ऐसी विद्या तो मुझे भी नहीं आती!',
        onScreenCaption: 'बिना चोट दिए 7 तीरों का चमत्कार!',
        captionHighlightWords: ['7', 'तीरों'],
        characters: ['arjun'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_right',
        transition: 'dissolve',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_center',
        visualFocus: 'Focused warrior archer drawing bowstring through shimmering golden forest mist',
      },
      {
        label: 'Reveal — Political Threat',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'व्यास महाभारत में लिखा है कि एकलव्य के पिता हिरण्यधनु दुश्मन जरासंध के सेनापति थे। द्रोण को डर था कि यह शक्ति हस्तिनापुर के खिलाफ इस्तेमाल होगी — और उनका अर्जुन को दिया वचन भी टूट जाएगा!',
        onScreenCaption: 'दुश्मन जरासंध का सेनापति था उसका पिता!',
        captionHighlightWords: ['जरासंध', 'सेनापति'],
        characters: ['arjun', 'krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Intense dusk lighting illuminating warrior bow and shadowy forest pillars',
      },
      {
        label: 'Twist — Still Greater',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'गुरुदक्षिणा के बाद भी एकलव्य ने अपनी दो उंगलियों से तीर चलाना सीखा — और आगे चलकर श्री कृष्ण के हाथ से ही उसे वीरगति मिली!',
        onScreenCaption: 'अंगूठा नहीं रहा — पर हिम्मत नहीं हारी!',
        captionHighlightWords: ['हिम्मत', 'नहीं'],
        characters: ['krishna'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Cosmic calm portrait of Lord Krishna radiating timeless justice in indigo light',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'कर्म और पक्षपात की इस कहानी पर अपनी राय कमेंट करो और फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — ग्रंथों का सच',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['arjun'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dandaka_mist',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Misty sunrise over quiet ancient forest valley',
      },
    ],
  },
  {
    storyKey: 'gandhari_curse_krishna_dwarka_end',
    epic: 'mahabharata',
    pillar: 'secret_event',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Mahabharata, Stri Parva (Ch. 25) & Mausala Parva',
    title: 'गांधारी के श्राप को कृष्ण ने मुस्कुराकर क्यों स्वीकार किया?',
    summary: 'युद्ध के 36 साल बाद आखिर द्वारका समुद्र में कैसे डूबी और कृष्ण के अपने कुल का अंत कैसे हुआ?',
    characters: ['krishna', 'duryodhana'],
    defaultHookMood: 'emotional',
    defaultTheme: 'lanka_obsidian',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: '100 बेटों की लाशों के बीच खड़ी माँ गांधारी ने जब कृष्ण को श्राप दिया... तो कृष्ण ने उसे रोका नहीं, मुस्कुराकर स्वीकार कर लिया!',
        onScreenText: 'गांधारी का श्राप — कृष्ण मुस्कुरा पड़े!',
        highlightWords: ['श्राप', 'मुस्कुरा'],
      },
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'युद्ध के ठीक 36वें साल में सोने की द्वारका समुद्र में समा गई — और कोई दुश्मन नहीं, खुद यादव एक दूसरे से लड़ पड़े!',
        onScreenText: '36वें साल में डूब गई सोने की द्वारका!',
        highlightWords: ['36वें', 'डूब'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'भगवान कृष्ण चाहते तो अपना वंश बचा सकते थे... फिर उन्होंने गांधारी का श्राप क्यों पूरा होने दिया?',
        onScreenText: 'कृष्ण ने अपना वंश क्यों नहीं बचाया?',
        highlightWords: ['वंश', 'बचाया'],
      },
    ],
    ctaLoopLine: 'धर्म सबके लिए बराबर होता है — चाहे स्वयं भगवान ही क्यों न हों। फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Krishna', '#Dwarka', '#Gandhari', '#Mahabharata'],
    scenes: [
      {
        label: 'Hook — The Curse',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: '100 बेटों की लाशों के बीच खड़ी माँ गांधारी ने जब कृष्ण को श्राप दिया... तो कृष्ण ने उसे रोका नहीं, मुस्कुराकर स्वीकार कर लिया!',
        onScreenCaption: 'गांधारी का श्राप — 36 साल बाद अंत!',
        captionHighlightWords: ['36', 'अंत'],
        characters: ['krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Solemn compassionate Lord Krishna bathed in smoky crimson dusk embers',
      },
      {
        label: 'Setup — Mother Grief',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'गांधारी ने कहा — कृष्ण, तुम चाहते तो युद्ध रोक सकते थे! इसलिए जैसे मेरा कुल आपस में लड़कर खत्म हुआ, ठीक 36 साल बाद तुम्हारा यादव कुल भी खत्म हो जाएगा!',
        onScreenCaption: '"36 साल बाद तुम्हारा कुल भी खत्म होगा!"',
        captionHighlightWords: ['36', 'कुल'],
        characters: ['duryodhana', 'krishna'],
        shotType: 'duo_confrontation',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Dark tragic battlefield haze glowing softly under storm clouds',
      },
      {
        label: 'Reveal — Krishna Accepts',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'कृष्ण शांत रहे और बोले — देवी, यह तो पहले से ही तय था। कलियुग में बढ़ते अहंकार और मदिरा से मेरा वंश किसी और के हाथ नहीं, खुद अपने ही अहंकार से टूटेगा।',
        onScreenCaption: '"मेरा वंश खुद अपने अहंकार से टूटेगा!"',
        captionHighlightWords: ['अहंकार', 'टूटेगा'],
        characters: ['krishna'],
        shotType: 'hero_portrait',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'full',
        visualFocus: 'Divine peaceful portrait of Lord Krishna glowing against midnight sapphire sea',
      },
      {
        label: 'Twist — Dwarka Submerges',
        role: 'twist',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'ठीक 36वें साल में प्रभास क्षेत्र में यादव एक दूसरे से लड़ पड़े — और जैसे ही कृष्ण ने धरती छोड़ी, पूरी सोने की द्वारका समुद्र में हमेशा के लिए समा गई!',
        onScreenCaption: 'आज भी समुद्र के नीचे है द्वारका!',
        captionHighlightWords: ['द्वारका', 'समुद्र'],
        characters: ['krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Mystic dark ocean waves enveloping ancient golden city horizon at twilight',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'कर्म का कानून सब पर लागू होता है! फॉलो करो एमबी रहस्य ऐसे ही अनसुने रहस्यों के लिए!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रोज़ नया रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Serene moonlit ocean horizon fading into sacred blue silence',
      },
    ],
  },
  {
    storyKey: 'lakshman_rekha_valmiki_truth',
    epic: 'ramayana',
    pillar: 'hidden_fact',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana (Aranya Kanda) vs Ramcharitmanas',
    title: 'क्या वाल्मीकि रामायण में लक्ष्मण रेखा थी?',
    summary: 'जो लक्ष्मण रेखा हम बचपन से टीवी पर देखते आए हैं — क्या वो सच में वाल्मीकि रामायण में लिखी है? असली सच आपको चौंका देगा!',
    characters: ['lakshman', 'sita', 'ravana'],
    defaultHookMood: 'twist',
    defaultTheme: 'dandaka_mist',
    hooks: [
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'आपको लगता है माता सीता ने लक्ष्मण रेखा पार की थी... पर असली वाल्मीकि रामायण में लक्ष्मण रेखा का कोई ज़िक्र ही नहीं है!',
        onScreenText: 'वाल्मीकि रामायण में लक्ष्मण रेखा नहीं थी?',
        highlightWords: ['लक्ष्मण', 'रेखा'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'तो फिर लक्ष्मण रेखा की कहानी कहाँ से आई? 16वीं सदी के किस ग्रंथ ने इसे अमर कर दिया?',
        onScreenText: 'लक्ष्मण रेखा कहाँ से आई?',
        highlightWords: ['कहाँ', 'आई'],
      },
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'एक ऐसी रेखा जो सबसे ज़्यादा प्रसिद्ध है — पर सबसे प्राचीन रामायण में उसका एक श्लोक तक नहीं मिलता!',
        onScreenText: 'सबसे प्रसिद्ध रेखा — पर मूल ग्रंथ में गायब!',
        highlightWords: ['गायब', 'रेखा'],
      },
    ],
    ctaLoopLine: 'ऐसे ही प्रामाणिक वाल्मीकि तथ्य जानने के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#LakshmanRekha', '#ValmikiRamayana', '#MataSita', '#HiddenFact'],
    scenes: [
      {
        label: 'Hook — The Shocking Fact',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'आपको लगता है माता सीता ने लक्ष्मण रेखा पार की थी... पर असली वाल्मीकि रामायण में लक्ष्मण रेखा का कोई ज़िक्र ही नहीं है!',
        onScreenCaption: 'वाल्मीकि रामायण में लक्ष्मण रेखा नहीं!',
        captionHighlightWords: ['लक्ष्मण', 'रेखा'],
        characters: ['lakshman', 'sita'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_top',
        visualFocus: 'Misty emerald forest cottage at twilight with subtle golden glowing arc',
      },
      {
        label: 'Setup — What Valmiki Wrote',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'वाल्मीकि रामायण के अरण्य कांड में लक्ष्मण सिर्फ वन देवताओं से माता सीता की रक्षा की प्रार्थना करके दौड़ते हैं — ज़मीन पर कोई रेखा नहीं खींचते!',
        onScreenCaption: 'सिर्फ वन देवताओं से रक्षा की प्रार्थना!',
        captionHighlightWords: ['वन', 'रक्षा'],
        characters: ['lakshman'],
        shotType: 'action_midshot',
        cameraMotion: 'pan_right',
        transition: 'dissolve',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_center',
        visualFocus: 'Vigilant Lakshman gripping bow in deep misty emerald forest at dusk',
      },
      {
        label: 'Reveal — Where It Came From',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'लक्ष्मण रेखा का सबसे पहला प्रसिद्ध वर्णन तुलसीदास जी के रामचरितमानस के लंका कांड में मंदोदरी की ज़ुबानी और बांग्ला कृत्तिवासी रामायण में मिलता है!',
        onScreenCaption: 'रामचरितमानस और कृत्तिवासी रामायण में ज़िक्र!',
        captionHighlightWords: ['कृत्तिवासी', 'रामचरितमानस'],
        characters: ['sita', 'ravana'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Dramatic shadow of ancient golden Lanka palace arches at storm dusk',
      },
      {
        label: 'Twist — Deeper Meaning',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'रेखा ज़मीन पर हो या न हो — असली संदेश हमेशा मर्यादा और विवेक का था, जिसे लोग आज भी याद रखते हैं!',
        onScreenCaption: 'असली संदेश था — मर्यादा और विवेक!',
        captionHighlightWords: ['मर्यादा', 'विवेक'],
        characters: ['sita', 'lakshman'],
        shotType: 'establishing_wide',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Golden dawn rays piercing quiet misty Dandaka forest canopy',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'सही ग्रंथ और सही इतिहास के लिए फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — असली रामायण',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram', 'lakshman'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dandaka_mist',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Serene sunrise mist illuminating ancient temple trees',
      },
    ],
  },
  {
    storyKey: 'shabri_ber_matang_rishi_prophecy',
    epic: 'ramayana',
    pillar: 'untold_story',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Aranya Kanda (Ch. 74)',
    title: 'शबरी ने ज़िंदगी भर श्री राम का इंतज़ार क्यों किया?',
    summary: 'क्या आप जानते हैं मतंग ऋषि ने शबरी को क्या भविष्यवाणी दी थी — और वाल्मीकि रामायण में जूठे बेरों का असली सच क्या है?',
    characters: ['ram', 'lakshman'],
    defaultHookMood: 'emotional',
    defaultTheme: 'ayodhya_dawn',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'हर सुबह एक बूढ़ी भक्त आश्रम का रास्ता साफ़ करती रही... क्योंकि उसके गुरु ने कहा था — एक दिन श्री राम खुद तुम्हारे द्वार आएँगे!',
        onScreenText: 'ज़िंदगी भर का इंतज़ार — जब राम खुद आए!',
        highlightWords: ['इंतज़ार', 'राम'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'सबने जूठे बेर की कहानी सुनी है — पर वाल्मीकि रामायण में शबरी के आश्रम की एक और अद्भुत बात लिखी है!',
        onScreenText: 'शबरी के बेर का वाल्मीकि सच सुनो!',
        highlightWords: ['वाल्मीकि', 'सच'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'इतने बड़े-बड़े राजा और ऋषि छोड़कर श्री राम सबसे पहले शबरी की झोपड़ी में क्यों गए?',
        onScreenText: 'सबसे पहले शबरी के घर क्यों गए राम?',
        highlightWords: ['शबरी', 'राम'],
      },
    ],
    ctaLoopLine: 'जय श्री राम कमेंट में लिखो और भक्ति की ऐसी ही कथाओं के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Shabri', '#ShriRam', '#Ramayana', '#Bhakti'],
    scenes: [
      {
        label: 'Hook — Daily Wait',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'हर सुबह एक बूढ़ी भक्त आश्रम का रास्ता साफ़ करती रही... क्योंकि उसके गुरु ने कहा था — एक दिन श्री राम खुद तुम्हारे द्वार आएँगे!',
        onScreenCaption: 'रोज़ रास्ता साफ़ किया — एक विश्वास के साथ!',
        captionHighlightWords: ['विश्वास', 'साथ'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Warm saffron dawn light filtering onto serene forest hermitage pathway',
      },
      {
        label: 'Setup — Guru Prophecy',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'मतंग ऋषि ने देह त्यागने से पहले कहा था — शबरी, जब तक श्री राम यहाँ न आएँ, यहीं रहना। उनके दर्शन के बाद ही तुम्हें परम गति मिलेगी।',
        onScreenCaption: 'मतंग ऋषि का वादा: "राम खुद आएँगे!"',
        captionHighlightWords: ['राम', 'खुद'],
        characters: ['ram', 'lakshman'],
        shotType: 'duo_confrontation',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_center',
        visualFocus: 'Ram and Lakshman walking calmly through emerald sunlit Pampa lake grove',
      },
      {
        label: 'Reveal — Sweetest Offering',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'जब श्री राम आए, तो लोक-कथाओं के मुताबिक शबरी ने हर बेर चखकर सिर्फ मीठा बेर ही दिया — और राम ने प्रेम से उन्हें स्वीकार कर लिया। उनके लिए भक्ति से बड़ा कुछ नहीं था!',
        onScreenCaption: 'जूठे बेर नहीं — शुद्ध भक्ति का प्रेम!',
        captionHighlightWords: ['शुद्ध', 'भक्ति'],
        characters: ['ram'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_top',
        visualFocus: 'Gentle compassionate smile of Lord Ram bathed in golden sunrise warmth',
      },
      {
        label: 'Twist — Direction to Kishkindha',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'वाल्मीकि रामायण के मुताबिक शबरी ने ही श्री राम को किष्किंधा और सुग्रीव का रास्ता दिखाया — जहाँ से हनुमानजी की मुलाक़ात हुई!',
        onScreenCaption: 'शबरी ने ही दिया था हनुमान तक का रास्ता!',
        captionHighlightWords: ['हनुमान', 'रास्ता'],
        characters: ['ram', 'lakshman'],
        shotType: 'hero_portrait',
        cameraMotion: 'pan_right',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Golden forest clearing leading toward misty distant peaks at sunrise',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'प्रेम और श्रद्धा जात-पात नहीं देखती! जय श्री राम कमेंट करो और फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'जय श्री राम — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Tranquil saffron sunrise glow above sacred lotus lake',
      },
    ],
  },
  {
    storyKey: 'jatayu_dasharatha_friendship_last_stand',
    epic: 'ramayana',
    pillar: 'forgotten_character',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Aranya Kanda (Ch. 50–68)',
    title: 'जटायु ने अपनी जान माता सीता के लिए क्यों दी?',
    summary: 'जब पूरा जंगल खामोश था, एक बूढ़े पक्षी ने रावण का सोने का रथ तोड़ दिया — आखिर दशरथ और जटायु का क्या रिश्ता था?',
    characters: ['ram', 'sita', 'ravana'],
    defaultHookMood: 'emotional',
    defaultTheme: 'lanka_obsidian',
    hooks: [
      {
        mood: 'emotional',
        label: 'Emotional Hook',
        spokenLine: 'जटायु जानता था वो रावण से नहीं जीत सकता... फिर भी उसने आसमान में अकेले 10 सिर वाले राजा का रथ तोड़ दिया!',
        onScreenText: 'जान दे दी — पर सीता के लिए अकेला लड़ा!',
        highlightWords: ['सीता', 'अकेला'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'आखिर जटायु को वो कौन सा अधिकार मिला था जो अयोध्या के राजा दशरथ को भी नहीं मिला?',
        onScreenText: 'जो दशरथ को नहीं मिला — वो जटायु को मिला!',
        highlightWords: ['नहीं', 'जटायु'],
      },
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'रामायण का सबसे पहला बलिदान — जिसने अकेले रावण को धरती पर गिरने पर मजबूर कर दिया था!',
        onScreenText: 'रामायण का सबसे पहला महा-योद्धा!',
        highlightWords: ['सबसे', 'पहला'],
      },
    ],
    ctaLoopLine: 'दोस्ती और वीरता के प्रतीक जटायु को नमन! फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Jatayu', '#ShriRam', '#Ramayana', '#ForgottenHero'],
    scenes: [
      {
        label: 'Hook — First Martyr',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'जटायु जानता था वो रावण से नहीं जीत सकता... फिर भी उसने आसमान में अकेले 10 सिर वाले राजा का रथ तोड़ दिया!',
        onScreenCaption: 'अकेले ही तोड़ दिया रावण का रथ!',
        captionHighlightWords: ['तोड़', 'रावण'],
        characters: ['ravana', 'sita'],
        shotType: 'action_midshot',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Stormy volcanic twilight sky pierced by fiery golden sparks above forest',
      },
      {
        label: 'Setup — Dasharatha Friend',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'जटायु कोई आम पक्षी नहीं, राजा दशरथ के सबसे घनिष्ठ मित्र थे। जब माता सीता ने रोते हुए मदद पुकारी, तो बूढ़ा जटायु तुरंत रावण से भिड़ गया!',
        onScreenCaption: 'राजा दशरथ के सच्चे मित्र थे जटायु!',
        captionHighlightWords: ['सच्चे', 'मित्र'],
        characters: ['sita'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_center',
        visualFocus: 'Radiant serene Mata Sita backlit by dramatic storm clouds and golden rays',
      },
      {
        label: 'Reveal — Last Words to Ram',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'रावण ने चंद्रहास तलवार से उनके पंख काट दिए। फिर भी जटायु ने तब तक साँस रोकी जब तक श्री राम को बता न दिया कि रावण दक्षिण दिशा की तरफ गया है!',
        onScreenCaption: 'राम को बताया: "रावण दक्षिण की तरफ गया!"',
        captionHighlightWords: ['दक्षिण', 'गया'],
        characters: ['ram'],
        shotType: 'hero_portrait',
        cameraMotion: 'pull_out_reveal',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Grieving compassionate Lord Ram kneeling in gentle golden forest light',
      },
      {
        label: 'Twist — Greater Than Father',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'श्री राम खुद पिता दशरथ का अंतिम संस्कार नहीं कर पाए थे — पर जटायु का अंतिम संस्कार खुद उन्होंने अपनी गोद में रखकर किया!',
        onScreenCaption: 'श्री राम की गोद में मिला अंतिम संस्कार!',
        captionHighlightWords: ['गोद', 'संस्कार'],
        characters: ['ram'],
        shotType: 'divine_reveal',
        cameraMotion: 'pan_left',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Sacred warm sunrise beams shining on serene forested horizon',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'सही वक्त पर आवाज़ उठाना ही असली धर्म है! फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — रामायण के वीर',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Peaceful golden twilight forest opening into vast sky',
      },
    ],
  },
  {
    storyKey: 'hanuman_lanka_dahan_true_reason',
    epic: 'ramayana',
    pillar: 'secret_event',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Sundara Kanda (Ch. 54–55)',
    title: 'हनुमानजी ने पूरी लंका जलाई — पर 1 घर छोड़ दिया! क्यों?',
    summary: 'सोने की लंका को आग लगाने के पीछे सिर्फ गुस्सा नहीं था — जानिए हनुमानजी ने विभीषण का घर क्यों बचाया और बाद में पछताए क्यों?',
    characters: ['hanuman', 'ravana', 'vibhishan'],
    defaultHookMood: 'enthusiastic',
    defaultTheme: 'lanka_obsidian',
    hooks: [
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'रावण ने हनुमानजी की पूँछ जलाने का आदेश दिया था... पर अगले ही घंटे पूरी सोने की लंका ही राख हो गई!',
        onScreenText: '1 चिंगारी से पूरी लंका राख!',
        highlightWords: ['पूरी', 'लंका'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'जब पूरी लंका आग में जल रही थी, तब सिर्फ एक घर बिल्कुल सुरक्षित कैसे बच गया?',
        onScreenText: 'आग में सिर्फ 1 घर कैसे बच गया?',
        highlightWords: ['1', 'घर'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'लंका जलाने के बाद खुद हनुमानजी घबरा गए थे! ऐसा क्या खयाल आया था उनके मन में?',
        onScreenText: 'लंका जलाने के बाद घबरा क्यों गए हनुमान?',
        highlightWords: ['घबरा', 'हनुमान'],
      },
    ],
    ctaLoopLine: 'जय बजरंगबली कमेंट करो और ऐसे ही सुंदर कांड रहस्यों के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Hanuman', '#LankaDahan', '#SundaraKanda', '#Ramayana'],
    scenes: [
      {
        label: 'Hook — Golden Lanka Burns',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'रावण ने हनुमानजी की पूँछ जलाने का आदेश दिया था... पर अगले ही घंटे पूरी सोने की लंका ही राख हो गई!',
        onScreenCaption: 'रावण का अहंकार — पूरी लंका जल गई!',
        captionHighlightWords: ['पूरी', 'लंका'],
        characters: ['hanuman', 'ravana'],
        shotType: 'divine_reveal',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Colossal Lord Hanuman towering over fiery glowing golden Lanka cliffs',
      },
      {
        label: 'Setup — One Safe Home',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'हर महल पर आग की लपटें थीं, पर एक घर सुरक्षित था — विभीषण का! जहाँ श्री राम का नाम और तुलसी का पौधा लगा था।',
        onScreenCaption: 'सुरक्षित रहा सिर्फ विभीषण का घर!',
        captionHighlightWords: ['विभीषण', 'घर'],
        characters: ['vibhishan', 'hanuman'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_center',
        visualFocus: 'Contemplative noble Vibhishan lit softly by single calm diya amidst dark smoky sky',
      },
      {
        label: 'Reveal — Hanuman Fear',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'वाल्मीकि रामायण के मुताबिक आग लगाने के बाद हनुमानजी घबराकर समुद्र के पास बैठे — कहीं मेरी जल्दबाज़ी से अशोक वाटिका में माता सीता को कोई चोट तो नहीं लगी!',
        onScreenCaption: 'कहीं माता सीता को चोट तो नहीं लगी?',
        captionHighlightWords: ['माता', 'सीता'],
        characters: ['hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'pan_left',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'full',
        visualFocus: 'Devotional protective gaze of Lord Hanuman overlooking glowing dark ocean waves',
      },
      {
        label: 'Twist — Sita Blessing',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'तभी उन्हें खबर मिली कि अग्नि देव ने माता सीता की प्रार्थना से उन्हें एक खरोंच तक नहीं आने दी — और वो वापस श्री राम के पास जीत का संदेश लेकर उड़े!',
        onScreenCaption: 'अग्नि देव ने रखी पूरी सुरक्षा!',
        captionHighlightWords: ['पूरी', 'सुरक्षा'],
        characters: ['hanuman'],
        shotType: 'action_midshot',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_left',
        visualFocus: 'Radiant golden Lord Hanuman rising triumphantly toward bright morning clouds',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'जहाँ राम नाम है वहाँ आग भी शीतल है! जय बजरंगबली — फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'जय बजरंगबली — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['hanuman'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Dramatic glowing horizon over ocean separating dark Lanka from dawn light',
      },
    ],
  },
  {
    storyKey: 'ram_setu_nal_neel_curse_boon',
    epic: 'ramayana',
    pillar: 'mystery',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Yuddha Kanda (Ch. 22)',
    title: 'राम सेतु के पत्थर पानी पर कैसे तैरे?',
    summary: 'सिर्फ "श्री राम" लिखने से नहीं — वाल्मीकि रामायण में राम सेतु बनाने वाले 2 महान शिल्पकारों नल और नील का असली राज़ जानिए!',
    characters: ['ram', 'hanuman', 'lakshman'],
    defaultHookMood: 'question',
    defaultTheme: 'dandaka_mist',
    hooks: [
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'क्या राम सेतु के पत्थर सिर्फ नाम लिखने से तैर गए थे... या इसके पीछे 2 प्राचीन शिल्पकारों का अद्भुत विज्ञान और वरदान था?',
        onScreenText: 'राम सेतु के पत्थर कैसे तैरे?',
        highlightWords: ['कैसे', 'तैरे'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'वाल्मीकि रामायण के मुताबिक राम सेतु सिर्फ 5 दिन में तैयार हुआ था — और उसके मुख्य शिल्पकार थे विश्वकर्मा के बेटे नल!',
        onScreenText: 'सिर्फ 5 दिन में बना राम सेतु!',
        highlightWords: ['5', 'दिन'],
      },
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'जब समुद्र ने रास्ता नहीं दिया तो श्री राम ने अपना ब्रह्मास्त्र चढ़ाया — और समुद्र देव खुद हाथ जोड़कर आए!',
        onScreenText: 'जब समुद्र देव खुद माफ़ी माँगने आए!',
        highlightWords: ['समुद्र', 'देव'],
      },
    ],
    ctaLoopLine: 'जय श्री राम कमेंट करो और ऐसे ही प्राचीन विज्ञान तथ्यों के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#RamSetu', '#ShriRam', '#Hanuman', '#ValmikiRamayana'],
    scenes: [
      {
        label: 'Hook — Floating Stones',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'क्या राम सेतु के पत्थर सिर्फ नाम लिखने से तैर गए थे... या इसके पीछे 2 प्राचीन शिल्पकारों का अद्भुत विज्ञान और वरदान था?',
        onScreenCaption: 'राम सेतु के पत्थर — असली विज्ञान क्या था?',
        captionHighlightWords: ['असली', 'विज्ञान'],
        characters: ['ram', 'hanuman'],
        shotType: 'establishing_wide',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dandaka_mist',
        cropPreset: 'full',
        visualFocus: 'Epic ocean mist horizon with Lord Ram standing calmly near stone bridge shore',
      },
      {
        label: 'Setup — 3 Days Waiting',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: '3 दिन तक श्री राम ने समुद्र से विनती की। जब रास्ता नहीं मिला तो उन्होंने धनुष पर अग्नि-बाण चढ़ाया — तभी समुद्र देव प्रकट होकर बोले: मुझ पर सेतु बनाइए!',
        onScreenCaption: '3 दिन विनती के बाद — राम का अग्नि-बाण!',
        captionHighlightWords: ['3', 'अग्नि-बाण'],
        characters: ['ram', 'lakshman'],
        shotType: 'action_midshot',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_center',
        visualFocus: 'Noble Lord Ram gripping glowing Kodanda bow beside golden waves at sunrise',
      },
      {
        label: 'Reveal — Nal the Architect',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'समुद्र देव ने बताया कि वानर सेना में विश्वकर्मा के पुत्र नल को वरदान है — उसके हाथों से रखी हर चीज़ पानी पर टिक जाएगी!',
        onScreenCaption: 'मुख्य शिल्पकार नल — विश्वकर्मा के पुत्र!',
        captionHighlightWords: ['नल', 'विश्वकर्मा'],
        characters: ['hanuman'],
        shotType: 'hero_portrait',
        cameraMotion: 'pan_right',
        transition: 'fade',
        moodTheme: 'lanka_obsidian',
        cropPreset: 'closeup_top',
        visualFocus: 'Powerful Hanuman guiding floating ocean rocks amidst rising spray and dawn rays',
      },
      {
        label: 'Twist — 5 Days Miracle',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'पहले दिन 14 योजन, दूसरे दिन 20 योजन... और सिर्फ 5 दिन में 100 योजन लंबा राम सेतु तैयार हो गया!',
        onScreenCaption: 'सिर्फ 5 दिन में 100 योजन का सेतु!',
        captionHighlightWords: ['5', '100'],
        characters: ['ram', 'hanuman'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Golden sunrise beaming across calm ancient ocean path toward misty island',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'विश्वास और कला मिलकर असंभव को संभव बनाते हैं! फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'जय श्री राम — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dandaka_mist',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Tranquil emerald-gold ocean dawn shimmering softly',
      },
    ],
  },
  {
    storyKey: 'sita_swayamvar_shiva_bow_secret',
    epic: 'ramayana',
    pillar: 'hidden_fact',
    sourceType: 'valmiki_ramayana',
    sourceRef: 'Valmiki Ramayana, Bala Kanda (Ch. 67–75)',
    title: 'श्री राम ने शिव धनुष क्यों तोड़ा — सिर्फ सीता के लिए नहीं!',
    summary: 'शिवजी का पिनाक धनुष इतना भारी था कि 1000 योद्धा उसे हिला नहीं सके — फिर उसके टूटने पर परशुराम इतने क्रोधित क्यों हुए?',
    characters: ['ram', 'sita', 'lakshman'],
    defaultHookMood: 'enthusiastic',
    defaultTheme: 'ayodhya_dawn',
    hooks: [
      {
        mood: 'enthusiastic',
        label: 'Enthusiastic Hook',
        spokenLine: 'जिस शिव धनुष को रावण तक हिला नहीं सका... श्री राम ने उसे सिर्फ एक फूल की तरह उठाकर दो टुकड़े कर दिए!',
        onScreenText: 'रावण से नहीं हिला — राम ने तोड़ दिया!',
        highlightWords: ['नहीं', 'राम'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'पर क्या आपको पता है पिनाक धनुष के दो टुकड़े होते ही उसकी आवाज़ सुनकर परशुराम भागे-भागे क्यों आए?',
        onScreenText: 'धनुष टूटने पर परशुराम क्यों भड़के?',
        highlightWords: ['परशुराम', 'भड़के'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'धनुष टूटने के बाद असली परीक्षा शादी नहीं थी — श्री राम की असली परीक्षा परशुराम के विष्णु धनुष ने ली थी!',
        onScreenText: 'असली परीक्षा विष्णु धनुष ने ली!',
        highlightWords: ['विष्णु', 'धनुष'],
      },
    ],
    ctaLoopLine: 'जय श्री राम कमेंट करो और ऐसे ही अद्भुत रामायण रहस्यों के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#ShriRam', '#SitaSwayamvar', '#Parashuram', '#Ramayana'],
    scenes: [
      {
        label: 'Hook — Breaking Pinaka',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'जिस शिव धनुष को रावण तक हिला नहीं सका... श्री राम ने उसे सिर्फ एक फूल की तरह उठाकर दो टुकड़े कर दिए!',
        onScreenCaption: 'अकेले ही तोड़ दिया शिवजी का पिनाक!',
        captionHighlightWords: ['तोड़', 'पिनाक'],
        characters: ['ram'],
        shotType: 'hero_portrait',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_top',
        visualFocus: 'Serene youthful Lord Ram lifting radiant glowing celestial bow in golden light',
      },
      {
        label: 'Setup — Two Equal Bows',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'विश्वकर्मा ने दो दिव्य धनुष बनाए थे — एक शिवजी का पिनाक और एक विष्णु जी का शारंग। दोनों का मुक़ाबला आज तक अधूरा था!',
        onScreenCaption: 'दो दिव्य धनुष — पिनाक और शारंग!',
        captionHighlightWords: ['पिनाक', 'शारंग'],
        characters: ['ram', 'sita'],
        shotType: 'artifact_detail',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'kailash_silver',
        cropPreset: 'detail_zoom',
        visualFocus: 'Glowing cosmic energy cracking along ancient carved gold sacred bow',
      },
      {
        label: 'Reveal — Parashuram Arrives',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'जैसे ही पिनाक टूटा, परशुराम क्रोध में आए और विष्णु का शारंग धनुष राम को देकर बोले — अगर तुम असली योद्धा हो, तो इस पर तीर चढ़ाकर दिखाओ!',
        onScreenCaption: 'परशुराम की चुनौती: "शारंग उठाकर दिखाओ!"',
        captionHighlightWords: ['शारंग', 'चुनौती'],
        characters: ['ram', 'lakshman'],
        shotType: 'duo_confrontation',
        cameraMotion: 'pan_right',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_center',
        visualFocus: 'Lord Ram calm fearless posture facing storm of sparks with resolute eyes',
      },
      {
        label: 'Twist — The Avatar Recognized',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'जैसे ही श्री राम ने बिना किसी मेहनत शारंग पर प्रत्यंचा चढ़ाई, परशुराम की सारी शक्ति उनमें समा गई — वो समझ गए कि ये स्वयं विष्णु हैं!',
        onScreenCaption: 'तभी पहचाना — ये स्वयं विष्णु हैं!',
        captionHighlightWords: ['विष्णु', 'पहचाना'],
        characters: ['ram'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'full',
        visualFocus: 'Divine golden aura blazing behind serene Lord Ram beneath dawn sky',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'जय श्री राम कमेंट करो और रोज़ नए महाकाव्य रहस्यों के लिए फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'जय श्री राम — फॉलो करें एमबी रहस्य',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['ram', 'sita'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Golden palace dawn mist radiating peaceful divine light',
      },
    ],
  },
  {
    storyKey: 'parashuram_ram_to_karna_curse_link',
    epic: 'connection',
    pillar: 'surprising_connection',
    sourceType: 'vyasa_mahabharata',
    sourceRef: 'Valmiki Ramayana & Mahabharata (Shanti Parva)',
    title: 'परशुराम: एक ही गुरु जो राम से भी मिले और कर्ण के गुरु भी बने!',
    summary: 'त्रेता युग में श्री राम से हार मानने वाले परशुराम ने द्वापर युग में कर्ण को सबसे दर्दनाक श्राप क्यों दिया?',
    characters: ['karna', 'ram', 'arjun'],
    defaultHookMood: 'connection',
    defaultTheme: 'kailash_silver',
    hooks: [
      {
        mood: 'connection',
        label: 'Epic Connection',
        spokenLine: 'एक ऐसा चिरंजीवी गुरु जिसने रामायण में श्री राम की परीक्षा ली... और हज़ारों साल बाद महाभारत में कर्ण को श्राप दे दिया!',
        onScreenText: 'रामायण और महाभारत का एक गुरु!',
        highlightWords: ['एक', 'गुरु'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'बिच्छू के दर्द में खून बहने पर भी कर्ण हिला क्यों नहीं — और परशुराम को गुस्सा क्यों आ गया?',
        onScreenText: 'दर्द सहता रहा कर्ण — फिर भी श्राप क्यों?',
        highlightWords: ['कर्ण', 'श्राप'],
      },
      {
        mood: 'twist',
        label: 'Plot Twist Hook',
        spokenLine: 'अगर परशुराम ने कर्ण को श्राप न दिया होता, तो शायद कुरुक्षेत्र के 17वें दिन अर्जुन का बचना मुश्किल था!',
        onScreenText: 'उस श्राप ने बचा ली अर्जुन की जान!',
        highlightWords: ['अर्जुन', 'श्राप'],
      },
    ],
    ctaLoopLine: 'त्रेता और द्वापर के ऐसे ही गहरे संबंधों के लिए फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#Parashuram', '#Karna', '#ShriRam', '#EpicConnection'],
    scenes: [
      {
        label: 'Hook — One Immortal Guru',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'एक ऐसा चिरंजीवी गुरु जिसने रामायण में श्री राम की परीक्षा ली... और हज़ारों साल बाद महाभारत में कर्ण को श्राप दे दिया!',
        onScreenCaption: '1 गुरु — दोनों युगों का सबसे बड़ा संबंध!',
        captionHighlightWords: ['युगों', 'संबंध'],
        characters: ['ram', 'karna'],
        shotType: 'duo_confrontation',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'kailash_silver',
        cropPreset: 'closeup_top',
        visualFocus: 'Mystic Himalayan silver mist linking blazing Ram dawn and golden Karna dusk',
      },
      {
        label: 'Setup — Treta Yug Test',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'त्रेता युग में परशुराम ने श्री राम को पहचानकर तपस्या का रास्ता चुना। पर उन्होंने एक शपथ ली — अब वो सिर्फ ब्राह्मण को ही अस्त्रों की विद्या देंगे!',
        onScreenCaption: 'शपथ: अब सिर्फ ब्राह्मण को मिलेगी विद्या!',
        captionHighlightWords: ['ब्राह्मण', 'विद्या'],
        characters: ['ram'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'ayodhya_dawn',
        cropPreset: 'closeup_center',
        visualFocus: 'Serene Lord Ram bathed in golden saffron sunrise light',
      },
      {
        label: 'Reveal — Karna Sacrifice & Curse',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'द्वापर युग में कर्ण उनके पास गए। एक दिन एक कीड़े ने कर्ण की जाँघ काट दी, खून बह गया — पर गुरु की नींद न टूटे इसलिए कर्ण हिला नहीं! परशुराम समझ गए यह सहनशीलता सिर्फ क्षत्रिय में होती है!',
        onScreenCaption: 'दर्द सहता रहा — फिर भी मिला श्राप!',
        captionHighlightWords: ['श्राप', 'दर्द'],
        characters: ['karna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'pan_left',
        transition: 'fade',
        moodTheme: 'kurukshetra_ember',
        cropPreset: 'closeup_top',
        visualFocus: 'Noble Karna enduring quiet sorrowful pain backlit by blazing amber dusk',
      },
      {
        label: 'Twist — The 17th Day',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'परशुराम ने श्राप दिया — जब सबसे ज़्यादा ज़रूरत होगी, तू ब्रह्मास्त्र का मंत्र भूल जाएगा! और ठीक 17वें दिन अर्जुन के सामने वही हुआ!',
        onScreenCaption: '17वें दिन अर्जुन के सामने भूल गया मंत्र!',
        captionHighlightWords: ['17वें', 'भूल'],
        characters: ['karna', 'arjun'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'kailash_silver',
        cropPreset: 'full',
        visualFocus: 'Fiery Kurukshetra clash between golden Karna chariot and Arjun silhouette',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'एक ही गुरु ने दोनों युगों का इतिहास मोड़ दिया! फॉलो करो एमबी रहस्य!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — महाकाव्य संबंध',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['karna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'kailash_silver',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Wide twilight mountain horizon bridging glowing orange and indigo sky',
      },
    ],
  },
  {
    storyKey: 'bali_karma_krishna_jara_hunter_link',
    epic: 'connection',
    pillar: 'surprising_connection',
    sourceType: 'puranic',
    sourceRef: 'Puranic Tradition & Mahabharata (Mausala Parva)',
    title: 'त्रेता युग के 1 बाण का हिसाब... द्वापर युग में कृष्ण ने कैसे चुकाया?',
    summary: 'क्या आपको पता है कि जिस शिकारी जरा के तीर से श्री कृष्ण ने धरती छोड़ी, वो पिछले जन्म में कौन था?',
    characters: ['krishna', 'ram'],
    defaultHookMood: 'connection',
    defaultTheme: 'dwarka_sapphire',
    hooks: [
      {
        mood: 'connection',
        label: 'Epic Connection',
        spokenLine: 'त्रेता युग में श्री राम ने पेड़ के पीछे से बालि को बाण मारा था... और हज़ारों साल बाद द्वापर युग में खुद कृष्ण को उसी कर्म का हिसाब देना पड़ा!',
        onScreenText: 'रामायण के 1 बाण का हिसाब महाभारत में!',
        highlightWords: ['बाण', 'हिसाब'],
      },
      {
        mood: 'strange',
        label: 'Strange Hook',
        spokenLine: 'एक आम शिकारी के सिर्फ एक तीर ने स्वयं भगवान कृष्ण के अवतार का समय समाप्त कर दिया — पर वो शिकारी आखिर था कौन?',
        onScreenText: 'वो शिकारी जरा पिछले जन्म में कौन था?',
        highlightWords: ['जरा', 'कौन'],
      },
      {
        mood: 'question',
        label: 'Question Hook',
        spokenLine: 'जरा का तीर लगने के बाद कृष्ण रोए नहीं — उन्होंने शिकारी को गले लगाया और उसे सीधा शांति क्यों दी?',
        onScreenText: 'शिकारी को सज़ा नहीं — गले क्यों लगाया?',
        highlightWords: ['सज़ा', 'गले'],
      },
    ],
    ctaLoopLine: 'कर्म कभी किसी को नहीं छोड़ता — न मनुष्य न भगवान! फॉलो करो एमबी रहस्य!',
    hashtags: ['#MBRahasya', '#ShriRam', '#Krishna', '#Vali', '#Karma'],
    scenes: [
      {
        label: 'Hook — Karma Across Yugas',
        role: 'hook',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'त्रेता युग में श्री राम ने पेड़ के पीछे से बालि को बाण मारा था... और हज़ारों साल बाद द्वापर युग में खुद कृष्ण को उसी कर्म का हिसाब देना पड़ा!',
        onScreenCaption: 'त्रेता का कर्म — द्वापर में पूरा!',
        captionHighlightWords: ['त्रेता', 'द्वापर'],
        characters: ['ram', 'krishna'],
        shotType: 'duo_confrontation',
        cameraMotion: 'zoom_in_punch',
        transition: 'fadeblack',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_top',
        visualFocus: 'Mystic cosmic bridge glowing between saffron Lord Ram and sapphire Lord Krishna',
      },
      {
        label: 'Setup — Vali in Treta',
        role: 'setup',
        hookShift: false,
        durationSec: 10,
        narrationLine: 'रामायण में जब श्री राम ने पेड़ के पीछे छुपकर बालि का वध किया, तो बालि ने पूछा — प्रभु, आपने सामने आकर युद्ध क्यों नहीं किया?',
        onScreenCaption: 'बालि का सवाल: "छुपकर बाण क्यों मारा?"',
        captionHighlightWords: ['क्यों', 'बाण'],
        characters: ['ram'],
        shotType: 'hero_portrait',
        cameraMotion: 'slow_push',
        transition: 'dissolve',
        moodTheme: 'dandaka_mist',
        cropPreset: 'closeup_center',
        visualFocus: 'Serene dignified Lord Ram standing amidst quiet misty forest trees',
      },
      {
        label: 'Reveal — Jara the Hunter',
        role: 'reveal',
        hookShift: true,
        durationSec: 10,
        narrationLine: 'पौराणिक कथाओं के मुताबिक अगले युग में वही बालि शिकारी जरा बना! प्रभास के जंगल में उसने पेड़ के नीचे विश्राम करते श्री कृष्ण के पैर को हिरण समझकर छुपकर तीर चला दिया!',
        onScreenCaption: 'अगले युग में बालि बना शिकारी जरा!',
        captionHighlightWords: ['शिकारी', 'जरा'],
        characters: ['krishna'],
        shotType: 'dramatic_closeup',
        cameraMotion: 'pan_left',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'closeup_top',
        visualFocus: 'Peaceful twilight forest clearing where Lord Krishna rests beneath sacred tree',
      },
      {
        label: 'Twist — Karma Complete',
        role: 'twist',
        hookShift: true,
        durationSec: 9,
        narrationLine: 'जब जरा रोकर माफ़ी माँगने लगा, कृष्ण मुस्कुराकर बोले — डरो मत, मैंने जो वचन तुम्हें त्रेता में दिया था, आज वो पूरा हो गया!',
        onScreenCaption: '"आज त्रेता का वचन पूरा हुआ!"',
        captionHighlightWords: ['त्रेता', 'वचन'],
        characters: ['krishna', 'ram'],
        shotType: 'divine_reveal',
        cameraMotion: 'pull_out_reveal',
        transition: 'fadeblack',
        moodTheme: 'kailash_silver',
        cropPreset: 'full',
        visualFocus: 'Radiant divine golden-blue aura rising calmly into starry night sky',
      },
      {
        label: 'CTA',
        role: 'cta',
        hookShift: false,
        durationSec: 7,
        narrationLine: 'भगवान ने खुद कर्म के नियम का सम्मान किया! फॉलो करो एमबी रहस्य ऐसे ही ब्रह्मांडीय संबंधों के लिए!',
        onScreenCaption: 'फॉलो करें एमबी रहस्य — महाकाव्य संबंध',
        captionHighlightWords: ['एमबी', 'रहस्य'],
        characters: ['krishna'],
        shotType: 'establishing_wide',
        cameraMotion: 'drift_up',
        transition: 'fade',
        moodTheme: 'dwarka_sapphire',
        cropPreset: 'pan_frame_right',
        visualFocus: 'Tranquil glowing night horizon over sacred temple grove',
      },
    ],
  },
  ...MB_MH_1A_STORIES,
  ...MB_MH_1B_STORIES,
  ...MB_MH_1C_STORIES,
  ...MB_MH_2A_STORIES,
  ...MB_MH_2B_STORIES,
  ...MB_RM_1A_STORIES,
  ...MB_RM_1B_STORIES,
  ...MB_RM_2A_STORIES,
  ...MB_RM_CONN_2B_STORIES,
  ...MB_V2_MH_1_STORIES,
  ...MB_V2_MH_2_STORIES,
  ...MB_V2_MH_3_STORIES,
  ...MB_V2_MH_4_STORIES,
  ...MB_V2_MH_5_STORIES,
  ...MB_V2_RM_1_STORIES,
  ...MB_V2_RM_2_STORIES,
  ...MB_V2_RM_3_STORIES,
  ...MB_V2_CONN_1_STORIES,
  ...MB_V2_CONN_2_STORIES,
];

function buildBlueprintFromSeed(seed: CuratedStorySeed): MBScriptBlueprint {
  const totalSec = seed.scenes.reduce((acc, s) => acc + s.durationSec, 0);
  const roundedDur = totalSec <= 50 ? 45 : totalSec <= 75 ? 60 : totalSec <= 105 ? 90 : 120;
  const seoPack = buildMultiPlatformSeoPack({
    title: seed.title,
    summary: seed.summary,
    epic: seed.epic,
    pillar: seed.pillar,
    sourceType: seed.sourceType,
    sourceRef: seed.sourceRef,
    characters: seed.characters,
    hookLine: seed.hooks[0]?.spokenLine,
    ctaLoopLine: seed.ctaLoopLine,
    hashtags: seed.hashtags,
  });

  return {
    title: seed.title,
    epic: seed.epic,
    pillar: seed.pillar,
    sourceType: seed.sourceType,
    sourceRef: seed.sourceRef,
    language: 'hi',
    artStyle: 'cinematic_realistic_painting',
    durationSec: roundedDur as 45 | 60 | 90 | 120,
    hookMood: seed.defaultHookMood,
    selectedHookIndex: 0,
    themeId: seed.defaultTheme,
    characters: seed.characters,
    hooks: seed.hooks.map((h, i) => ({
      index: i,
      mood: h.mood,
      label: h.label,
      spokenLine: h.spokenLine,
      spokenDevanagari: h.spokenLine,
      onScreenText: h.onScreenText,
      highlightWords: h.highlightWords,
    })),
    ctaLoopLine: seed.ctaLoopLine,
    seoTitle: seoPack.seoTitle,
    seoDescription: seoPack.seoDescription,
    hashtags: seoPack.hashtags,
    youtubeTags: seoPack.youtubeTags,
    socialSeo: seoPack.socialSeo,
    scenes: seed.scenes.map((s, idx) => ({
      sceneIndex: idx,
      label: s.label,
      role: s.role,
      hookShift: s.hookShift,
      durationSec: s.durationSec,
      narrationLine: s.narrationLine,
      narrationDevanagari: s.narrationLine,
      onScreenCaption: s.onScreenCaption,
      captionHighlightWords: s.captionHighlightWords,
      characters: s.characters,
      shotType: s.shotType,
      cameraMotion: s.cameraMotion,
      transition: s.transition,
      moodTheme: s.moodTheme || seed.defaultTheme,
      cropPreset: s.cropPreset,
      imageAssetKey: s.imageAssetKey || '',
      imagePrompt: `${s.visualFocus}. ${buildCharacterStyleLock(s.characters)}`,
    })),
    generator: 'curated_vault',
  };
}

export async function seedMbRahasyaStories(db: AppDb): Promise<{ seededCount: number }> {
  let seededCount = 0;
  for (const seed of CURATED_MB_STORIES) {
    const existing = await db.get<{ id: number }>(
      `SELECT id FROM mb_stories WHERE story_key = ? LIMIT 1`,
      seed.storyKey
    );
    if (existing) continue;
    const blueprint = buildBlueprintFromSeed(seed);
    await db.run(
      `INSERT INTO mb_stories (
         story_key, epic, pillar, source_type, source_ref,
         title, summary, characters_json, default_hook_mood, default_theme,
         script_json, status
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?::jsonb, ?, ?, ?::jsonb, 'ready')
       ON CONFLICT (story_key) DO NOTHING`,
      seed.storyKey,
      seed.epic,
      seed.pillar,
      seed.sourceType,
      seed.sourceRef,
      seed.title,
      seed.summary,
      JSON.stringify(seed.characters),
      seed.defaultHookMood,
      seed.defaultTheme,
      JSON.stringify(blueprint)
    );
    seededCount += 1;
  }
  return { seededCount };
}

/**
 * Rebrands the existing single `brand_rashifal` row to MB Rahasya once (idempotent).
 * Respects any future user edits made in Brand Settings.
 */
export async function ensureMbRahasyaRebrand(db: AppDb): Promise<void> {
  const marker = await db.get<{ value: string }>(
    `SELECT value FROM app_settings WHERE key = 'mb_rahasya_rebrand_v1' LIMIT 1`
  );
  if (marker) return;

  await db.run(
    `UPDATE brand_groups
     SET name = ?,
         brand_wordmark = ?,
         handle_label = ?,
         website_label = ?,
         cta_tagline = ?,
         cta_subscribe_label = ?,
         cta_subscribe_sub = ?,
         hashtag_base = ?,
         notes = ?,
         voice_provider = 'edge_neural_madhur',
         updated_at = NOW()
     WHERE group_key = 'brand_rashifal' OR LOWER(name) = 'rashifal'`,
    MB_BRAND_DEFAULTS.name,
    MB_BRAND_DEFAULTS.wordmark,
    MB_BRAND_DEFAULTS.handle,
    MB_BRAND_DEFAULTS.website,
    MB_BRAND_DEFAULTS.tagline,
    MB_BRAND_DEFAULTS.ctaSubscribeLabel,
    MB_BRAND_DEFAULTS.ctaSubscribeSub,
    MB_BRAND_DEFAULTS.hashtags.slice(0, 3).join(' '),
    'MB Rahasya — Hidden facts, untold stories & mysteries from Ramayana and Mahabharata (Hindi Devanagari short videos).'
  );

  await db.run(
    `INSERT INTO app_settings (key, value, updated_at)
     VALUES ('mb_rahasya_rebrand_v1', ?, NOW())
     ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    JSON.stringify({ rebrandedAt: new Date().toISOString(), brand: MB_BRAND_DEFAULTS.name })
  );
}

/**
 * Removes ALL astrology, Rashifal, Panchang, and Numerology data from the database
 * and replaces designs & hooks exclusively with MB Rahasya (Ramayana, Mahabharata & Epic Connection).
 */
export async function purgeAstrologyAndSeedMbRahasya(db: AppDb): Promise<{
  brandId: number;
  designsSeeded: number;
  hooksSeeded: number;
}> {
  // 1. Delete ALL non-MB-Rahasya / astrology records across content & media tables
  await db.exec(`
    DELETE FROM phrase_history;
    DELETE FROM prediction_history;
    DELETE FROM daily_astronomy;
    DELETE FROM daily_content;
    DELETE FROM content_versions;
    DELETE FROM knowledge_entries;
    DELETE FROM category_designs;
    DELETE FROM brand_designs WHERE template_id NOT LIKE 'mb_%';
    DELETE FROM phrases WHERE phrase_key NOT LIKE 'MB_%';
    DELETE FROM social_publish_queue
      WHERE LOWER(COALESCE(content_type, '')) IN ('rashifal', 'panchang', 'numerology', 'astrology')
         OR LOWER(COALESCE(title, '')) LIKE '%rashifal%'
         OR LOWER(COALESCE(title, '')) LIKE '%panchang%'
         OR LOWER(COALESCE(title, '')) LIKE '%numerology%';
    DELETE FROM image_carousels WHERE deck_key NOT LIKE 'mb_%';
    DELETE FROM render_jobs WHERE job_id NOT LIKE 'mb_%' AND job_type != 'mb_rahasya_video';
  `);

  // 2. Ensure single brand_groups row is strictly MB Rahasya (zero Rashifal / astrology)
  let brandRow = await db.get<{ id: number }>(
    `SELECT id FROM brand_groups ORDER BY id ASC LIMIT 1`
  );
  if (!brandRow) {
    const inserted = await db.get<{ id: number }>(
      `INSERT INTO brand_groups (
         group_key, name, language_scope, content_types_json, sign_mode, video_format,
         voice_provider, include_videos, include_carousels, include_images, is_enabled,
         notes, auto_generate_enabled, auto_post_enabled,
         brand_wordmark, handle_label, website_label, cta_tagline, cta_subscribe_label,
         cta_subscribe_sub, hashtag_base, rotation_pool, rotation_lord_key,
         avoid_same_day_repeats, avoid_prev_day_streak
       ) VALUES (
         'brand_mb_rahasya', 'MB Rahasya', 'hi', '["mahabharata","ramayana","connection"]', 'none', 'vertical',
         'edge_neural_madhur', TRUE, TRUE, TRUE, TRUE,
         'MB Rahasya — Hidden facts, untold stories & mysteries from Ramayana, Mahabharata & Epic Connections (Hindi).', FALSE, FALSE,
         'MB RAHASYA', '@mbrahasya', 'mbrahasya.com', 'रामायण और महाभारत के अनसुने रहस्य', 'FOLLOW',
         'रोज़ नया रहस्य', '#MBRahasya #Mahabharata #Ramayana', 'all', 'all', TRUE, TRUE
       )
       RETURNING id`
    );
    brandRow = { id: Number(inserted!.id) };
  }
  const brandId = Number(brandRow.id);

  // Clean obsolete brand groups if more than 1 exist
  await db.run(`DELETE FROM brand_groups WHERE id != ?`, brandId);

  // Clear old astrology category links before deleting astrology categories
  await db.run(`UPDATE brand_groups SET category_id = NULL WHERE id = ?`, brandId);
  await db.run(
    `DELETE FROM content_categories WHERE slug IN ('rashifal', 'panchang', 'numerology', 'dosh_upay', 'vastu', 'palmistry')`
  );

  // Seed MB Rahasya categories
  const epicCategories = [
    ['mahabharata', 'Mahabharata', 'knowledge', 'Untold stories, hidden facts & Kurukshetra mysteries from Vyasa Mahabharata.'],
    ['ramayana', 'Ramayana', 'knowledge', 'Lesser-known secrets, forgotten heroes & wisdom from Valmiki Ramayana.'],
    ['connection', 'Epic Connection', 'knowledge', 'Surprising links connecting Treta Yug (Ramayana) and Dwapar Yug (Mahabharata).'],
  ] as const;
  for (const [slug, name, source, desc] of epicCategories) {
    await db.run(
      `INSERT INTO content_categories (slug, name, content_source, description, is_active)
       VALUES (?, ?, ?, ?, TRUE)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, content_source = EXCLUDED.content_source, description = EXCLUDED.description, is_active = TRUE`,
      slug,
      name,
      source,
      desc
    );
  }
  const primaryCat = await db.get<{ id: number }>(
    `SELECT id FROM content_categories WHERE slug = 'mahabharata' LIMIT 1`
  );
  if (primaryCat) {
    await db.run(
      `UPDATE content_categories SET assigned_brand_id = ? WHERE slug = 'mahabharata'`,
      brandId
    );
  }

  // Update brand_groups metadata cleanly to MB Rahasya
  await db.run(
    `UPDATE brand_groups
     SET group_key = 'brand_mb_rahasya',
         name = ?,
         language_scope = 'hi',
         content_types_json = '["mahabharata","ramayana","connection"]'::jsonb,
         sign_mode = 'none',
         category_id = ?,
         brand_wordmark = ?,
         handle_label = ?,
         website_label = ?,
         cta_tagline = ?,
         cta_subscribe_label = ?,
         cta_subscribe_sub = ?,
         hashtag_base = ?,
         notes = 'MB Rahasya — Ramayana, Mahabharata & Epic Connection short videos, carousels, hooks & scripts (Hindi).',
         voice_provider = 'edge_neural_madhur',
         updated_at = NOW()
     WHERE id = ?`,
    MB_BRAND_DEFAULTS.name,
    primaryCat?.id ?? null,
    MB_BRAND_DEFAULTS.wordmark,
    MB_BRAND_DEFAULTS.handle,
    MB_BRAND_DEFAULTS.website,
    MB_BRAND_DEFAULTS.tagline,
    MB_BRAND_DEFAULTS.ctaSubscribeLabel,
    MB_BRAND_DEFAULTS.ctaSubscribeSub,
    MB_BRAND_DEFAULTS.hashtags.slice(0, 3).join(' '),
    brandId
  );

  // 3. Seed 36 Brand-New MB Rahasya Designs into brand_designs
  let designsSeeded = 0;
  for (const d of MB_DESIGN_CATALOG) {
    await db.run(
      `INSERT INTO brand_designs (
         design_key, brand_group_id, template_id, display_name, deity_key, is_light_theme, is_active
       ) VALUES (?, ?, ?, ?, ?, ?, TRUE)
       ON CONFLICT (design_key) DO UPDATE
       SET brand_group_id = EXCLUDED.brand_group_id,
           display_name = EXCLUDED.display_name,
           deity_key = EXCLUDED.deity_key,
           is_light_theme = EXCLUDED.is_light_theme,
           is_active = TRUE,
           updated_at = NOW()`,
      d.designKey,
      brandId,
      d.templateId,
      d.displayName,
      d.epic,
      d.isLightTheme
    );
    designsSeeded += 1;
  }

  // 4. Seed 60 Brand-New MB Rahasya Hindi Viral Hooks into phrases
  let hooksSeeded = 0;
  for (const h of MB_HOOK_CATALOG) {
    const sentiment =
      h.mood === 'strange'
        ? 'cautious'
        : h.mood === 'question' || h.mood === 'twist'
          ? 'neutral'
          : 'positive';
    await db.run(
      `INSERT INTO phrases (
         phrase_key, language, category, sentiment, text, tags, cooldown_days, is_active,
         brand_group_id, brand_category_id
       ) VALUES (?, 'hi', ?, ?, ?, ?::jsonb, 14, TRUE, ?, ?)
       ON CONFLICT (phrase_key) DO UPDATE
       SET language = EXCLUDED.language,
           category = EXCLUDED.category,
           sentiment = EXCLUDED.sentiment,
           text = EXCLUDED.text,
           tags = EXCLUDED.tags,
           is_active = TRUE,
           brand_group_id = EXCLUDED.brand_group_id,
           brand_category_id = EXCLUDED.brand_category_id`,
      h.phraseKey,
      `mb_hook_${h.mood}`,
      sentiment,
      h.text,
      JSON.stringify([h.epic, h.mood, 'mb_rahasya', 'hindi']),
      brandId,
      primaryCat?.id ?? null
    );
    hooksSeeded += 1;
  }

  // 5. Update app_settings brand defaults away from Dashamarg/Astrology
  await db.run(
    `INSERT INTO app_settings (key, value, updated_at)
     VALUES ('brand', ?::jsonb, NOW())
     ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    JSON.stringify({
      name: MB_BRAND_DEFAULTS.name,
      website: `https://${MB_BRAND_DEFAULTS.website}`,
      tagline: MB_BRAND_DEFAULTS.tagline,
      defaultLanguage: 'hi',
      logoAssetId: null,
      watermarkEnabled: false,
      watermarkPosition: 'top_right',
      watermarkOpacity: 0.85,
      watermarkScale: 'medium',
      frameStyle: 'cinematic_painting',
    })
  );

  await db.run(
    `INSERT INTO app_settings (key, value, updated_at)
     VALUES ('mb_rahasya_astrology_purged_v1', ?, NOW())
     ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    JSON.stringify({
      purgedAt: new Date().toISOString(),
      brand: MB_BRAND_DEFAULTS.name,
      designsSeeded,
      hooksSeeded,
    })
  );

  return { brandId, designsSeeded, hooksSeeded };
}

/**
 * Idempotent migration that converts all existing seeded MB Rahasya stories,
 * catalog hooks, and linked scripts in the database from Hinglish to pure Devanagari Hindi.
 * Preserves user-chosen themes, hook index, voice provider, render state, and scene image assignments.
 */
export async function migrateMbRahasyaToHindi(db: AppDb): Promise<{
  skipped: boolean;
  storiesUpdated: number;
  hooksUpdated: number;
  scriptsUpdated: number;
  customScriptsRemaining: number;
}> {
  const marker = await db.get<{ value: string }>(
    `SELECT value FROM app_settings WHERE key = 'mb_rahasya_hindi_v1' LIMIT 1`
  );
  if (marker) {
    return {
      skipped: true,
      storiesUpdated: 0,
      hooksUpdated: 0,
      scriptsUpdated: 0,
      customScriptsRemaining: 0,
    };
  }

  let storiesUpdated = 0;
  let hooksUpdated = 0;
  let scriptsUpdated = 0;

  const storyIdToSeed = new Map<number, CuratedStorySeed>();
  const storyIdToBlueprint = new Map<number, MBScriptBlueprint>();

  // 1. Update all curated stories in mb_stories
  for (const seed of CURATED_MB_STORIES) {
    const blueprint = buildBlueprintFromSeed(seed);
    const existing = await db.get<{ id: number }>(
      `SELECT id FROM mb_stories WHERE story_key = ? LIMIT 1`,
      seed.storyKey
    );
    if (!existing) continue;
    await db.run(
      `UPDATE mb_stories
       SET title = ?,
           summary = ?,
           script_json = ?::jsonb,
           updated_at = NOW()
       WHERE id = ?`,
      seed.title,
      seed.summary,
      JSON.stringify(blueprint),
      existing.id
    );
    storyIdToSeed.set(Number(existing.id), seed);
    storyIdToBlueprint.set(Number(existing.id), blueprint);
    storiesUpdated += 1;
  }

  // 2. Update all 60 MB_* hooks in phrases
  for (const h of MB_HOOK_CATALOG) {
    const sentiment =
      h.mood === 'strange'
        ? 'cautious'
        : h.mood === 'question' || h.mood === 'twist'
          ? 'neutral'
          : 'positive';
    const res = await db.run(
      `UPDATE phrases
       SET language = 'hi',
           category = ?,
           sentiment = ?,
           text = ?,
           tags = ?::jsonb,
           is_active = TRUE
       WHERE phrase_key = ?`,
      `mb_hook_${h.mood}`,
      sentiment,
      h.text,
      JSON.stringify([h.epic, h.mood, 'mb_rahasya', 'hindi']),
      h.phraseKey
    );
    if (res.changes > 0) hooksUpdated += 1;
  }

  // 3. Update existing mb_scripts linked to curated stories (preserving user choices & image keys)
  const existingScripts = await db.all<{
    id: number;
    story_id: number | null;
    selected_hook_index: number;
    theme_id: string;
    hook_mood: string;
    script_json: string | Record<string, unknown>;
  }>(`SELECT id, story_id, selected_hook_index, theme_id, hook_mood, script_json FROM mb_scripts`);

  let customScriptsRemaining = 0;

  for (const row of existingScripts) {
    const sid = row.story_id != null ? Number(row.story_id) : null;
    const blueprintTemplate = sid != null ? storyIdToBlueprint.get(sid) : undefined;
    if (!blueprintTemplate) {
      customScriptsRemaining += 1;
      continue;
    }

    let oldJson: Partial<MBScriptBlueprint> = {};
    try {
      oldJson =
        typeof row.script_json === 'string'
          ? (JSON.parse(row.script_json) as Partial<MBScriptBlueprint>)
          : ((row.script_json as Partial<MBScriptBlueprint>) || {});
    } catch {
      oldJson = {};
    }

    const hookIdx =
      Number.isInteger(row.selected_hook_index) &&
      row.selected_hook_index >= 0 &&
      row.selected_hook_index < blueprintTemplate.hooks.length
        ? row.selected_hook_index
        : 0;
    const selectedHook = blueprintTemplate.hooks[hookIdx] || blueprintTemplate.hooks[0];

    const updatedScenes = blueprintTemplate.scenes.map((scene, idx) => {
      const prevScene = Array.isArray(oldJson.scenes) ? oldJson.scenes[idx] : undefined;
      const baseScene = {
        ...scene,
        imageAssetKey: prevScene?.imageAssetKey || scene.imageAssetKey || '',
      };
      if (idx === 0 && selectedHook) {
        return {
          ...baseScene,
          narrationLine: selectedHook.spokenLine,
          narrationDevanagari: selectedHook.spokenLine,
          onScreenCaption: selectedHook.onScreenText,
          captionHighlightWords: selectedHook.highlightWords,
        };
      }
      return baseScene;
    });

    const updatedBlueprint: MBScriptBlueprint = {
      ...blueprintTemplate,
      language: 'hi',
      hookMood: (row.hook_mood as MBScriptBlueprint['hookMood']) || selectedHook?.mood || blueprintTemplate.hookMood,
      selectedHookIndex: hookIdx,
      themeId: (row.theme_id as MBScriptBlueprint['themeId']) || blueprintTemplate.themeId,
      scenes: updatedScenes,
    };

    await db.run(
      `UPDATE mb_scripts
       SET title = ?,
           script_json = ?::jsonb,
           updated_at = NOW()
       WHERE id = ?`,
      updatedBlueprint.title,
      JSON.stringify(updatedBlueprint),
      row.id
    );
    scriptsUpdated += 1;
  }

  // 4. Mark migration complete
  await db.run(
    `INSERT INTO app_settings (key, value, updated_at)
     VALUES ('mb_rahasya_hindi_v1', ?, NOW())
     ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    JSON.stringify({
      migratedAt: new Date().toISOString(),
      storiesUpdated,
      hooksUpdated,
      scriptsUpdated,
      customScriptsRemaining,
    })
  );

  return {
    skipped: false,
    storiesUpdated,
    hooksUpdated,
    scriptsUpdated,
    customScriptsRemaining,
  };
}

/**
 * Idempotent v2 upgrade:
 * Updates barbarika_three_arrows_mystery in mb_stories and any linked mb_scripts
 * with the scripturally authentic 6-scene Skanda Purana script (including the Peepal tree test)
 * and exact 1-to-1 pinned paintings.
 */
export async function migrateMbRahasyaVisualUpgradeV2(db: AppDb): Promise<{
  skipped: boolean;
  scriptsUpdated: number;
}> {
  const marker = await db.get<{ value: string }>(
    `SELECT value FROM app_settings WHERE key = 'mb_rahasya_visual_v2' LIMIT 1`
  );
  if (marker) {
    return { skipped: true, scriptsUpdated: 0 };
  }

  const barbarikaSeed = CURATED_MB_STORIES.find((s) => s.storyKey === 'barbarika_three_arrows_mystery');
  let scriptsUpdated = 0;

  if (barbarikaSeed) {
    const blueprint = buildBlueprintFromSeed(barbarikaSeed);
    const storyRow = await db.get<{ id: number }>(
      `SELECT id FROM mb_stories WHERE story_key = 'barbarika_three_arrows_mystery' LIMIT 1`
    );
    if (storyRow) {
      await db.run(
        `UPDATE mb_stories
         SET title = ?, summary = ?, source_ref = ?, characters_json = ?::jsonb,
             script_json = ?::jsonb, updated_at = NOW()
         WHERE id = ?`,
        barbarikaSeed.title,
        barbarikaSeed.summary,
        barbarikaSeed.sourceRef,
        JSON.stringify(barbarikaSeed.characters),
        JSON.stringify(blueprint),
        storyRow.id
      );

      const linkedScripts = await db.all<{ id: number; selected_hook_index: number }>(
        `SELECT id, selected_hook_index FROM mb_scripts WHERE story_id = ?`,
        storyRow.id
      );
      for (const sc of linkedScripts) {
        const hookIdx =
          Number.isInteger(sc.selected_hook_index) &&
          sc.selected_hook_index >= 0 &&
          sc.selected_hook_index < blueprint.hooks.length
            ? sc.selected_hook_index
            : 0;
        const selectedHook = blueprint.hooks[hookIdx] || blueprint.hooks[0];
        const scenesWithHook = blueprint.scenes.map((scene, idx) =>
          idx === 0 && selectedHook
            ? {
                ...scene,
                narrationLine: selectedHook.spokenLine,
                narrationDevanagari: selectedHook.spokenLine,
                onScreenCaption: selectedHook.onScreenText,
                captionHighlightWords: selectedHook.highlightWords,
              }
            : scene
        );
        const updatedBp: MBScriptBlueprint = {
          ...blueprint,
          selectedHookIndex: hookIdx,
          scenes: scenesWithHook,
        };
        await db.run(
          `UPDATE mb_scripts
           SET title = ?, duration_sec = ?, script_json = ?::jsonb, updated_at = NOW()
           WHERE id = ?`,
          updatedBp.title,
          updatedBp.durationSec,
          JSON.stringify(updatedBp),
          sc.id
        );
        scriptsUpdated += 1;
      }
    }
  }

  await db.run(
    `INSERT INTO app_settings (key, value, updated_at)
     VALUES ('mb_rahasya_visual_v2', ?, NOW())
     ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    JSON.stringify({ migratedAt: new Date().toISOString(), scriptsUpdated })
  );

  return { skipped: false, scriptsUpdated };
}

/**
 * Idempotent v3 SEO & 36-painting visual vault upgrade:
 * - Upgrades all curated stories in mb_stories with multi-platform bilingual SEO packs (YT/IG/FB/X),
 *   Hindi BORI cleanup, and matched scene paintings including the 7 newly registered hero artworks.
 * - Backfills socialSeo + youtubeTags on existing mb_scripts and replaces any stale deity_laxmi assignments.
 */
export async function migrateMbRahasyaSeoV3(db: AppDb): Promise<{
  skipped: boolean;
  storiesUpdated: number;
  scriptsUpdated: number;
}> {
  const marker = await db.get<{ value: string }>(
    `SELECT value FROM app_settings WHERE key = 'mb_rahasya_seo_v3' LIMIT 1`
  );
  if (marker) {
    return { skipped: true, storiesUpdated: 0, scriptsUpdated: 0 };
  }

  const assets = await listMbVisualAssets(db);
  const seedByKey = new Map(CURATED_MB_STORIES.map((s) => [s.storyKey, s]));
  let storiesUpdated = 0;
  let scriptsUpdated = 0;

  for (const seed of CURATED_MB_STORIES) {
    const row = await db.get<{ id: number }>(
      `SELECT id FROM mb_stories WHERE story_key = ? LIMIT 1`,
      seed.storyKey
    );
    if (!row) continue;
    const blueprint = buildBlueprintFromSeed(seed);
    const matchedScenes = applyVisualMatchingToScenes(blueprint.scenes, seed.epic, assets, {
      preserveAssigned: true,
    });
    const nextBlueprint: MBScriptBlueprint = {
      ...blueprint,
      scenes: matchedScenes,
    };
    await db.run(
      `UPDATE mb_stories
       SET title = ?, summary = ?, source_ref = ?, characters_json = ?::jsonb,
           script_json = ?::jsonb, updated_at = NOW()
       WHERE id = ?`,
      seed.title,
      seed.summary,
      seed.sourceRef,
      JSON.stringify(seed.characters),
      JSON.stringify(nextBlueprint),
      row.id
    );
    storiesUpdated += 1;
  }

  const scriptRows = await db.all<{
    id: number;
    story_id: number | null;
    title: string;
    epic: MBEpic;
    pillar: MBPillar;
    script_json: unknown;
  }>(`SELECT id, story_id, title, epic, pillar, script_json FROM mb_scripts`);

  const storySummaryById = new Map<number, { summary: string; storyKey: string }>();
  const storyRows = await db.all<{ id: number; story_key: string; summary: string }>(
    `SELECT id, story_key, summary FROM mb_stories`
  );
  for (const sr of storyRows) {
    storySummaryById.set(Number(sr.id), { summary: sr.summary, storyKey: sr.story_key });
  }

  const newHeroChars = new Set(['duryodhana', 'sita', 'kunti', 'vibhishan', 'vyasa', 'vidura', 'ganesha', 'brahma']);

  for (const row of scriptRows) {
    let bp: MBScriptBlueprint | null = null;
    if (row.script_json && typeof row.script_json === 'object') {
      bp = row.script_json as MBScriptBlueprint;
    } else if (typeof row.script_json === 'string') {
      try {
        bp = JSON.parse(row.script_json) as MBScriptBlueprint;
      } catch {
        bp = null;
      }
    }
    if (!bp) continue;

    const storyMeta = row.story_id ? storySummaryById.get(Number(row.story_id)) : undefined;
    const seed = storyMeta ? seedByKey.get(storyMeta.storyKey) : undefined;
    const seoPack = buildMultiPlatformSeoPack({
      title: bp.title || row.title,
      summary: seed?.summary || storyMeta?.summary || bp.hooks?.[bp.selectedHookIndex || 0]?.spokenLine || bp.title,
      epic: bp.epic || row.epic || 'mahabharata',
      pillar: bp.pillar || row.pillar || 'hidden_fact',
      sourceType: bp.sourceType,
      sourceRef: bp.sourceRef,
      characters: bp.characters,
      hookLine: bp.hooks?.[bp.selectedHookIndex || 0]?.spokenLine,
      ctaLoopLine: bp.ctaLoopLine,
      hashtags: bp.hashtags,
    });

    // Clear stale fallback keys on non-pinned hero scenes so they pick up newly painted portraits
    const cleanedScenes = (bp.scenes || []).map((sc) => {
      const textCleaned = (sc.narrationLine || '').replace(/मूल BORI संस्करण/g, 'मूल प्रामाणिक पुणे संस्करण');
      const hasNewHero = (sc.characters || []).some((c) => newHeroChars.has(c));
      const isBadLakshmi = sc.imageAssetKey === 'mb_builtin_deity_laxmi';
      const needsRematch = isBadLakshmi || (hasNewHero && !sc.imageAssetKey.includes(sc.characters[0] || ''));
      return {
        ...sc,
        narrationLine: textCleaned,
        narrationDevanagari: sc.narrationDevanagari
          ? sc.narrationDevanagari.replace(/मूल BORI संस्करण/g, 'मूल प्रामाणिक पुणे संस्करण')
          : textCleaned,
        imageAssetKey: needsRematch ? '' : sc.imageAssetKey,
        imageAssetId: needsRematch ? null : sc.imageAssetId,
      };
    });

    const rematchedScenes = applyVisualMatchingToScenes(cleanedScenes, bp.epic || row.epic, assets, {
      preserveAssigned: true,
    });

    const nextBp: MBScriptBlueprint = {
      ...bp,
      seoTitle: seoPack.seoTitle,
      seoDescription: seoPack.seoDescription,
      hashtags: seoPack.hashtags,
      youtubeTags: seoPack.youtubeTags,
      socialSeo: seoPack.socialSeo,
      scenes: rematchedScenes,
    };

    await db.run(
      `UPDATE mb_scripts SET script_json = ?::jsonb, updated_at = NOW() WHERE id = ?`,
      JSON.stringify(nextBp),
      row.id
    );
    scriptsUpdated += 1;
  }

  await db.run(
    `INSERT INTO app_settings (key, value, updated_at)
     VALUES ('mb_rahasya_seo_v3', ?, NOW())
     ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    JSON.stringify({ migratedAt: new Date().toISOString(), storiesUpdated, scriptsUpdated })
  );

  return { skipped: false, storiesUpdated, scriptsUpdated };
}

