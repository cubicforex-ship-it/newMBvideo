import type { MBEpic, MBHookMood, MBMoodThemeId } from './mbRahasyaTypes';

export type MBDesignLayoutStyle =
  | 'full_bleed_cinematic'
  | 'portrait_focus'
  | 'hook_punch_poster'
  | 'relic_macro'
  | 'duo_clash'
  | 'scroll_archive';

export interface MBDesignTemplate {
  designKey: string;
  templateId: string;
  displayName: string;
  epic: MBEpic;
  themeId: MBMoodThemeId;
  layoutStyle: MBDesignLayoutStyle;
  preferredCharacters: string[];
  description: string;
  isLightTheme: boolean;
}

export interface MBHookSeedItem {
  phraseKey: string;
  epic: MBEpic;
  mood: MBHookMood;
  language: 'hi'; // Devanagari Hindi script
  text: string;
}

const LAYOUT_SPECS: Array<{ id: MBDesignLayoutStyle; label: string; desc: string }> = [
  { id: 'full_bleed_cinematic', label: 'Cinematic Epic', desc: 'Full-bleed oil painting with golden caption strip' },
  { id: 'portrait_focus', label: 'Hero Portrait', desc: 'Tight dramatic character close-up with dark lower third' },
  { id: 'hook_punch_poster', label: 'Hook Punch Poster', desc: 'Bold upper-highlight viral cover frame for Reels/Shorts' },
  { id: 'relic_macro', label: 'Weapon & Relic', desc: 'Macro focus on divine bow, chakra, kavach, or gada' },
  { id: 'duo_clash', label: 'Duo Showdown', desc: 'Confrontation framing spotlighting two central heroes' },
  { id: 'scroll_archive', label: 'Sacred Scroll', desc: 'Museum archive framing with text-source credit strip' },
];

const EPIC_THEME_PAIRS: Array<{
  epic: MBEpic;
  themeId: MBMoodThemeId;
  namePrefix: string;
  characters: string[];
  isLight: boolean;
}> = [
  {
    epic: 'mahabharata',
    themeId: 'kurukshetra_ember',
    namePrefix: 'Kurukshetra Ember',
    characters: ['krishna', 'arjun', 'karna'],
    isLight: false,
  },
  {
    epic: 'mahabharata',
    themeId: 'dwarka_sapphire',
    namePrefix: 'Dwarka Sapphire',
    characters: ['krishna', 'arjun', 'barbarika'],
    isLight: false,
  },
  {
    epic: 'ramayana',
    themeId: 'ayodhya_dawn',
    namePrefix: 'Ayodhya Dawn',
    characters: ['ram', 'urmila', 'lakshman'],
    isLight: true,
  },
  {
    epic: 'ramayana',
    themeId: 'dandaka_mist',
    namePrefix: 'Dandaka Mist',
    characters: ['ram', 'sita', 'lakshman', 'vibhishan'],
    isLight: false,
  },
  {
    epic: 'connection',
    themeId: 'lanka_obsidian',
    namePrefix: 'Lanka Obsidian',
    characters: ['hanuman', 'ravana', 'karna'],
    isLight: false,
  },
  {
    epic: 'connection',
    themeId: 'kailash_silver',
    namePrefix: 'Kailash Silver',
    characters: ['hanuman', 'krishna', 'arjun'],
    isLight: false,
  },
];

export const MB_DESIGN_CATALOG: MBDesignTemplate[] = EPIC_THEME_PAIRS.flatMap((pair) =>
  LAYOUT_SPECS.map((layout) => {
    const templateId = `mb_${pair.themeId}_${layout.id}`;
    return {
      designKey: `mb_design:${templateId}`,
      templateId,
      displayName: `${pair.namePrefix} — ${layout.label}`,
      epic: pair.epic,
      themeId: pair.themeId,
      layoutStyle: layout.id,
      preferredCharacters: pair.characters,
      description: layout.desc,
      isLightTheme: pair.isLight,
    };
  })
);

export const MB_HOOK_CATALOG: MBHookSeedItem[] = [
  // ---- QUESTION HOOKS (10) ----
  { phraseKey: 'MB_Q_01', epic: 'mahabharata', mood: 'question', language: 'hi', text: 'युद्ध जीतने के बाद श्री कृष्ण ने अर्जुन को रथ से पहले क्यों उतारा?' },
  { phraseKey: 'MB_Q_02', epic: 'mahabharata', mood: 'question', language: 'hi', text: 'क्या श्री कृष्ण ने जान-बूझकर कर्ण का कवच युद्ध से पहले मँगवाया था?' },
  { phraseKey: 'MB_Q_03', epic: 'mahabharata', mood: 'question', language: 'hi', text: 'सिर्फ़ 3 बाणों में पूरा युद्ध ख़त्म! फिर श्री कृष्ण ने बर्बरीक को क्यों रोका?' },
  { phraseKey: 'MB_Q_04', epic: 'mahabharata', mood: 'question', language: 'hi', text: '14वें दिन दोपहर में अचानक रात कैसे हो गई थी? सुदर्शन चक्र या योगमाया?' },
  { phraseKey: 'MB_Q_05', epic: 'ramayana', mood: 'question', language: 'hi', text: 'रावण ज़िंदा था, फिर भी श्री राम ने विभीषण को लंका का राजा पहले क्यों बनाया?' },
  { phraseKey: 'MB_Q_06', epic: 'ramayana', mood: 'question', language: 'hi', text: 'क्या आपको पता है बचपन में हनुमान जी का असली नाम हनुमान नहीं था?' },
  { phraseKey: 'MB_Q_07', epic: 'ramayana', mood: 'question', language: 'hi', text: 'लक्ष्मण 14 साल तक बिना सोए कैसे रह सके? इसके पीछे किसका त्याग था?' },
  { phraseKey: 'MB_Q_08', epic: 'ramayana', mood: 'question', language: 'hi', text: 'श्री राम ने ख़ुद लक्ष्मण को रावण से ज्ञान लेने क्यों भेजा था?' },
  { phraseKey: 'MB_Q_09', epic: 'connection', mood: 'question', language: 'hi', text: 'रामायण के सबसे बड़े योद्धा हनुमान जी महाभारत में अर्जुन के रथ पर क्यों बैठे?' },
  { phraseKey: 'MB_Q_10', epic: 'mahabharata', mood: 'question', language: 'hi', text: 'अश्वत्थामा को मौत देने के बजाय श्री कृष्ण ने 3,000 साल का श्राप क्यों दिया?' },

  // ---- EMOTIONAL HOOKS (10) ----
  { phraseKey: 'MB_E_01', epic: 'mahabharata', mood: 'emotional', language: 'hi', text: 'कर्ण को पता था कवच देने से मौत पक्की है... फिर भी उसने अपनी छाती चीर दी।' },
  { phraseKey: 'MB_E_02', epic: 'ramayana', mood: 'emotional', language: 'hi', text: 'जिसने 14 साल लक्ष्मण के हिस्से की नींद अपने ऊपर ले ली, इतिहास ने उसे ही भुला दिया।' },
  { phraseKey: 'MB_E_03', epic: 'mahabharata', mood: 'emotional', language: 'hi', text: 'उस आख़िरी शाम अर्जुन को लगा था वो जीत गए... पर श्री कृष्ण की ख़ामोशी ने सब कह दिया।' },
  { phraseKey: 'MB_E_04', epic: 'mahabharata', mood: 'emotional', language: 'hi', text: 'बर्बरीक ने अपना शीश दान कर दिया — और उसी बलिदान ने उन्हें बनाया खाटू श्याम।' },
  { phraseKey: 'MB_E_05', epic: 'mahabharata', mood: 'emotional', language: 'hi', text: 'कुंती ने कर्ण को गले लगाया, पर तब तक बहुत देर हो चुकी थी।' },
  { phraseKey: 'MB_E_06', epic: 'ramayana', mood: 'emotional', language: 'hi', text: 'शबरी ने चखे हुए बेर दिए... और श्री राम ने उनमें भक्ति का सबसे मीठा स्वाद देखा।' },
  { phraseKey: 'MB_E_07', epic: 'mahabharata', mood: 'emotional', language: 'hi', text: 'अभिमन्यु अकेले 7 महारथियों से लड़ा — और चक्रव्यूह का दरवाज़ा हमेशा के लिए बंद रहा।' },
  { phraseKey: 'MB_E_08', epic: 'ramayana', mood: 'emotional', language: 'hi', text: 'जटायु जानता था वो रावण से नहीं जीत सकता, फिर भी आख़िरी साँस तक लड़ा।' },
  { phraseKey: 'MB_E_09', epic: 'ramayana', mood: 'emotional', language: 'hi', text: 'जब श्री राम ने अपनी अँगूठी पाताल में गिरा दी, तब हनुमान जी को सबसे बड़ा सच मिला।' },
  { phraseKey: 'MB_E_10', epic: 'mahabharata', mood: 'emotional', language: 'hi', text: 'उस रात श्री कृष्ण ने अपनी सारी दया छोड़ दी — जब पांडवों के सोते पुत्र मारे गए।' },

  // ---- STRANGE HOOKS (10) ----
  { phraseKey: 'MB_S_01', epic: 'mahabharata', mood: 'strange', language: 'hi', text: 'एक कटा हुआ सिर... जिसने पहाड़ पर बैठकर 18 दिन तक पूरा महाभारत देखा!' },
  { phraseKey: 'MB_S_02', epic: 'mahabharata', mood: 'strange', language: 'hi', text: '18 दिन तक जो रथ दिव्य अस्त्रों से नहीं टूटा... बिना छुए एक सेकंड में राख हो गया!' },
  { phraseKey: 'MB_S_03', epic: 'ramayana', mood: 'strange', language: 'hi', text: 'पाताल लोक में हनुमान जी को श्री राम की एक नहीं, हज़ारों बिल्कुल एक जैसी अँगूठियाँ मिलीं!' },
  { phraseKey: 'MB_S_04', epic: 'mahabharata', mood: 'strange', language: 'hi', text: 'अर्जुन ने मिट्टी के शिवलिंग पर फूल चढ़ाए... और वो एक शिकारी के सिर पर दिखाई दिए!' },
  { phraseKey: 'MB_S_05', epic: 'mahabharata', mood: 'strange', language: 'hi', text: 'क्या महाभारत का सबसे श्रापित योद्धा अश्वत्थामा आज भी जंगलों में भटक रहा है?' },
  { phraseKey: 'MB_S_06', epic: 'ramayana', mood: 'strange', language: 'hi', text: 'रावण समुद्र के पानी को मीठा और स्वर्ग तक सीढ़ी बनाना चाहता था!' },
  { phraseKey: 'MB_S_07', epic: 'mahabharata', mood: 'strange', language: 'hi', text: 'संजय ने कुरुक्षेत्र से मीलों दूर बैठकर लाइव दृश्य कैसे देखे थे?' },
  { phraseKey: 'MB_S_08', epic: 'ramayana', mood: 'strange', language: 'hi', text: 'पुष्पक विमान में चाहे जितने लोग बैठ जाएँ, एक सीट हमेशा ख़ाली रहती थी!' },
  { phraseKey: 'MB_S_09', epic: 'connection', mood: 'strange', language: 'hi', text: 'क्या रामायण सिर्फ़ एक बार हुई थी? वासुकी ने समय का सबसे हैरतअंगेज़ राज़ बताया!' },
  { phraseKey: 'MB_S_10', epic: 'mahabharata', mood: 'strange', language: 'hi', text: 'भीष्म पितामह 58 दिन तक बाणों की सेज पर ज़िंदा रहे — उत्तरायण की प्रतीक्षा में!' },

  // ---- ENTHUSIASTIC HOOKS (10) ----
  { phraseKey: 'MB_EN_01', epic: 'mahabharata', mood: 'enthusiastic', language: 'hi', text: 'अर्जुन ने ऐसा बाण चलाया था जिसे देखकर देवता भी हिल गए!' },
  { phraseKey: 'MB_EN_02', epic: 'ramayana', mood: 'enthusiastic', language: 'hi', text: 'एक छोटा बालक सीधा सूरज को मीठा फल समझकर निगलने उड़ चला!' },
  { phraseKey: 'MB_EN_03', epic: 'connection', mood: 'enthusiastic', language: 'hi', text: '10,000 हाथियों की ताक़त वाला भीम... एक बूढ़े वानर की पूँछ नहीं हिला सका!' },
  { phraseKey: 'MB_EN_04', epic: 'mahabharata', mood: 'enthusiastic', language: 'hi', text: 'श्री कृष्ण की वो सबसे तेज़ चाल जिसमें पूरी कौरव सेना जाल में फँस गई!' },
  { phraseKey: 'MB_EN_05', epic: 'ramayana', mood: 'enthusiastic', language: 'hi', text: 'हनुमान जी ने लंका जलाई नहीं... उन्होंने अहंकार की सोने की दीवारें पिघला दी थीं!' },
  { phraseKey: 'MB_EN_06', epic: 'mahabharata', mood: 'enthusiastic', language: 'hi', text: 'जब गांडीव धनुष और विजय धनुष एक साथ टकराए — धरती काँप उठी थी!' },
  { phraseKey: 'MB_EN_07', epic: 'ramayana', mood: 'enthusiastic', language: 'hi', text: 'श्री राम के कोदंड बाण की आवाज़ ने पूरी लंका में भूकंप ला दिया था!' },
  { phraseKey: 'MB_EN_08', epic: 'mahabharata', mood: 'enthusiastic', language: 'hi', text: 'एक ही रात में घटोत्कच ने कौरव सेना में ऐसा तूफ़ान मचाया कि कर्ण को वासवी शक्ति चलानी पड़ी!' },
  { phraseKey: 'MB_EN_09', epic: 'ramayana', mood: 'enthusiastic', language: 'hi', text: 'पूरा द्रोणागिरी पर्वत उठाकर लाने वाले हनुमान जी की शक्ति का राज़!' },
  { phraseKey: 'MB_EN_10', epic: 'mahabharata', mood: 'enthusiastic', language: 'hi', text: 'जब श्री कृष्ण ने कहा: पार्थ, सूरज अभी डूबा नहीं है — अगला पल इतिहास बन गया!' },

  // ---- PLOT TWIST HOOKS (10) ----
  { phraseKey: 'MB_T_01', epic: 'mahabharata', mood: 'twist', language: 'hi', text: 'आपने सुना होगा श्री कृष्ण ने चक्र से सूरज छुपाया... पर असली व्यास महाभारत कुछ और कहती है!' },
  { phraseKey: 'MB_T_02', epic: 'ramayana', mood: 'twist', language: 'hi', text: 'आपको लगता है रावण सिर्फ़ अहंकारी था? मरते वक़्त उसकी 3 बातें सुनकर सोच बदल जाएगी!' },
  { phraseKey: 'MB_T_03', epic: 'mahabharata', mood: 'twist', language: 'hi', text: 'अर्जुन ने युद्ध अपनी ताक़त से नहीं जीता था — श्री कृष्ण ने ख़ुद उस राज़ से पर्दा उठाया!' },
  { phraseKey: 'MB_T_04', epic: 'ramayana', mood: 'twist', language: 'hi', text: 'विभीषण ग़द्दार नहीं था — श्री राम ने समुद्र किनारे उसका मास्टरस्ट्रोक समझाया!' },
  { phraseKey: 'MB_T_05', epic: 'mahabharata', mood: 'twist', language: 'hi', text: 'कवच के बदले इंद्र को ऐसा वरदान देना पड़ा जिसने श्री कृष्ण की चिंता बढ़ा दी!' },
  { phraseKey: 'MB_T_06', epic: 'ramayana', mood: 'twist', language: 'hi', text: 'रामायण की सबसे कम चर्चा होने वाली वीरांगना ने ही लंका युद्ध की चाबी दी थी!' },
  { phraseKey: 'MB_T_07', epic: 'mahabharata', mood: 'twist', language: 'hi', text: 'बर्बरीक ने बताया — महाभारत में न अर्जुन जीता, न भीम... फिर जीता कौन?' },
  { phraseKey: 'MB_T_08', epic: 'mahabharata', mood: 'twist', language: 'hi', text: 'दुर्योधन का सच्चा दोस्त कौन था? कर्ण नहीं, एक छुपा हुआ नाम आपको चौंका देगा!' },
  { phraseKey: 'MB_T_09', epic: 'ramayana', mood: 'twist', language: 'hi', text: 'सीता स्वयंवर का धनुष टूटना इत्तेफ़ाक़ नहीं था — इसके पीछे एक पुरानी भविष्यवाणी थी!' },
  { phraseKey: 'MB_T_10', epic: 'mahabharata', mood: 'twist', language: 'hi', text: 'शकुनि ने सिर्फ़ पांडवों को नहीं, पूरे हस्तिनापुर को बर्बाद करने की क़सम खाई थी!' },

  // ---- EPIC CONNECTION HOOKS (10) ----
  { phraseKey: 'MB_C_01', epic: 'connection', mood: 'connection', language: 'hi', text: 'त्रेता युग के एक श्राप का हिसाब... द्वापर युग के कुरुक्षेत्र में पूरा हुआ!' },
  { phraseKey: 'MB_C_02', epic: 'connection', mood: 'connection', language: 'hi', text: 'रामायण के हनुमान और महाभारत के भीम — जब दो भाइयों की ताक़त टकराई!' },
  { phraseKey: 'MB_C_03', epic: 'connection', mood: 'connection', language: 'hi', text: 'बाली को छुपकर मारने का कर्म... श्री कृष्ण के रूप में कैसे वापस आया?' },
  { phraseKey: 'MB_C_04', epic: 'connection', mood: 'connection', language: 'hi', text: 'जाम्बवान जो रामायण में श्री राम के साथ थे, महाभारत में श्री कृष्ण से कैसे भिड़े?' },
  { phraseKey: 'MB_C_05', epic: 'connection', mood: 'connection', language: 'hi', text: 'परशुराम ने राम से धनुष टूटते देखा, और महाभारत में कर्ण के गुरु भी वही बने!' },
  { phraseKey: 'MB_C_06', epic: 'connection', mood: 'connection', language: 'hi', text: 'द्वापर युग में अर्जुन के रथ पर बैठकर हनुमान जी ने त्रेता युग का वादा निभाया!' },
  { phraseKey: 'MB_C_07', epic: 'connection', mood: 'connection', language: 'hi', text: 'लक्ष्मण और बलराम — दोनों शेषनाग के अवतार, दोनों की सोच बिल्कुल एक जैसी!' },
  { phraseKey: 'MB_C_08', epic: 'connection', mood: 'connection', language: 'hi', text: 'हर युग में समय का चक्र चलता है — हनुमान जी और वासुकी की रहस्यमयी मुलाक़ात!' },
  { phraseKey: 'MB_C_09', epic: 'connection', mood: 'connection', language: 'hi', text: 'जितना गहरा रामायण का धर्म है, उतना ही तेज़ महाभारत की रणनीति का रहस्य!' },
  { phraseKey: 'MB_C_10', epic: 'connection', mood: 'connection', language: 'hi', text: 'रावण के श्राप और श्री कृष्ण के सुदर्शन चक्र में एक छुपा हुआ रहस्यमयी जुड़ाव!' },
];
