export type LanguageDirection = 'ltr' | 'rtl';

export type SocialIdentity = {
  platform: 'YouTube' | 'Facebook' | 'Instagram' | 'Threads' | 'WhatsApp';
  url: string;
  username: string;
  enabled: boolean;
};

export type JoinSettings = {
  creator: boolean;
  business: boolean;
  professional: boolean;
  student: boolean;
  partner: boolean;
};

export type LanguageConfig = {
  languageCode: string;
  languageName: string;
  nativeLanguageName: string;
  subdomain: string;
  nativeStarHindisName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  youtubeUrl: string;
  youtubeChannelId: string | null;
  introductionVideoId: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  threadsUrl: string | null;
  whatsappUrl: string | null;
  socialIdentities: SocialIdentity[];
  enabled: boolean;
  rtl: LanguageDirection;
  sortOrder: number;
  // Content configuration (PRIORITY 7)
  content: {
    hero: {
      heading: string;
      subheading: string;
      ctaWatch: string;
      ctaJoin: string;
    };
    about: {
      heading: string;
      body: string;
    };
    creator: {
      heading: string;
      cta: string;
    };
    business: {
      heading: string;
      cta: string;
    };
    join: {
      heading: string;
      subheading: string;
    };
    footer: {
      networkLabel: string;
      tagline: string;
    };
  };
};

export const LANGUAGES: LanguageConfig[] = [
  {
    languageCode: 'hi',
    languageName: 'Hindi',
    nativeLanguageName: 'हिन्दी',
    subdomain: 'hi',
    nativeStarHindisName: 'स्टार हिंदीस',
    description: 'भारत का सबसे बड़ा बहुभाषी डिजिटल मीडिया और मुद्रीकरण पारिस्थितिकी तंत्र।',
    seoTitle: 'स्टार हिंदीस हिंदी | डिजिटल स्टार बनें',
    seoDescription: 'स्टार हिंदीस हिंदी चैनल — हिंदी में डिजिटल रचनाकारों के लिए एक मंच। कनेक्ट करें, बनाएं और कमाएं।',
    youtubeUrl: 'https://www.youtube.com/@StarHindisHindi',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 1,
    content: {
      hero: {
        heading: 'जहां हर हिंदुस्तानी डिजिटल स्टार बनता है',
        subheading: 'हिंदी में कंटेंट बनाएं, दर्शक बढ़ाएं और कमाएं। स्टार हिंदीस नेटवर्क का हिस्सा बनें।',
        ctaWatch: 'परिचय वीडियो देखें',
        ctaJoin: 'स्टार हिंदीस से जुड़ें',
      },
      about: {
        heading: 'स्टार हिंदीस हिंदी के बारे में',
        body: 'हिंदी बोलने वाले रचनाकारों, उद्यमियों और डिजिटल उत्साही लोगों के लिए एक मंच। अपनी भाषा में बढ़ें।',
      },
      creator: {
        heading: 'रचनाकार के रूप में जुड़ें',
        cta: 'रचनाकार के रूप में आवेदन करें',
      },
      business: {
        heading: 'अपना व्यवसाय पंजीकृत करें',
        cta: 'व्यवसाय पंजीकरण',
      },
      join: {
        heading: 'स्टार हिंदीस से जुड़ें',
        subheading: 'अपनी भाषा में मुफ्त में शामिल हों और अपना डिजिटल स्टार बनाएं।',
      },
      footer: {
        networkLabel: 'स्टार हिंदीस नेटवर्क',
        tagline: 'अपनी भाषा में डिजिटल स्टार बनें।',
      },
    },
  },
  {
    languageCode: 'ur',
    languageName: 'Urdu',
    nativeLanguageName: 'اردو',
    subdomain: 'ur',
    nativeStarHindisName: 'اسٹار ہندیس',
    description: 'بھارت کا سب سے بڑا کثیر لسانی ڈیجٹل میڈیا اور منیٹائزیشن ایکو سسٹم۔',
    seoTitle: 'اسٹار ہندیس اردو | ڈیجیٹل ستار بنیں',
    seoDescription: 'اسٹار ہندیس اردو چینل — اردو میں ڈیجٹل مبدعين کے لئے ایک پلیٹ فارم۔ جڑیں، تخلیق کریں اور کمائیں۔',
    youtubeUrl: 'https://www.youtube.com/@StarHindisUrdu',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'rtl',
    sortOrder: 2,
    content: {
      hero: {
        heading: 'جہاں ہر ہندوستانی ڈیجیٹل ستار بنتا ہے',
        subheading: 'اردو میں material بنائیں، سامعین بڑھائیں اور کمائیں۔ اسٹار ہندیس نیٹ ورک کا حصہ بنیں۔',
        ctaWatch: 'تعارف ویڈیو دیکھیں',
        ctaJoin: 'اسٹار ہندیس سے جڑیں',
      },
      about: {
        heading: 'اسٹار ہندیس اردو کے بارے میں',
        body: 'اردو بولنے والے مبدعين، کاروبار اور ڈیجٹل شوقین人们 کے لئے ایک پلیٹ فارم۔ اپنی زبان میں ترقی کریں۔',
      },
      creator: {
        heading: 'مبدع کے طور پر جڑیں',
        cta: 'مبدع کے طور پر درخواست دیں',
      },
      business: {
        heading: 'اپنا کاروبار رجسٹر کریں',
        cta: 'کاروبار رجسٹریشن',
      },
      join: {
        heading: 'اسٹار ہندیس سے جڑیں',
        subheading: 'اپنی زبان میں مفت میں شامل ہوں اور اپنا ڈیجیٹل ستار بنائیں۔',
      },
      footer: {
        networkLabel: 'اسٹار ہندیس نیٹ ورک',
        tagline: 'اپنی زبان میں ڈیجیٹل ستار بنیں۔',
      },
    },
  },
  {
    languageCode: 'en',
    languageName: 'English',
    nativeLanguageName: 'English',
    subdomain: 'en',
    nativeStarHindisName: 'Star Hindis',
    description: "India's largest multilingual digital media & monetization ecosystem.",
    seoTitle: 'Star Hindis English | Become a Digital Star',
    seoDescription: 'Star Hindis English — A platform for digital creators in India. Connect, create and earn.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisEnglish',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 3,
    content: {
      hero: {
        heading: 'Where Every Indian Becomes a Digital Star',
        subheading: 'Create content in English, grow your audience and earn. Join the Star Hindis network.',
        ctaWatch: 'Watch Introduction',
        ctaJoin: 'Join Star Hindis',
      },
      about: {
        heading: 'About Star Hindis English',
        body: 'A platform for English-speaking creators, entrepreneurs and digital enthusiasts in India. Grow in your language.',
      },
      creator: {
        heading: 'Join as Creator',
        cta: 'Apply as Creator',
      },
      business: {
        heading: 'Register Business',
        cta: 'Business Registration',
      },
      join: {
        heading: 'Join Star Hindis',
        subheading: 'Join free in your language and build your digital star.',
      },
      footer: {
        networkLabel: 'STAR HINDIS NETWORK',
        tagline: 'Become a Digital Star in your language.',
      },
    },
  },
  {
    languageCode: 'te',
    languageName: 'Telugu',
    nativeLanguageName: 'తెలుగు',
    subdomain: 'te',
    nativeStarHindisName: 'స్టార్ హిందీస్',
    description: 'భారతదేశంలో అతిపెద్ద বহुभಾಷా డిజిటల్ మీడియా మరియు ఆటోమేటਿਕ ಜೀವనావరణ వ్యవస్థ.',
    seoTitle: 'స్టార్ హిందీస్ తెలుగు | డిజిటల్ స్టార్ AWARD',
    seoDescription: 'స్టార్ హిందీస్ టెలుగు — తెలుగులో డిజಿಟల్ సృష్టికర్తల కోసం ఒక వేదిక. కనెక్ట్ అవ్వండి, సృష్టించండి మరియు సంపాదించండి.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisTelugu',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 4,
    content: {
      hero: {
        heading: 'ప్రతివారి భారతీయుడు డిజిటల్ స్టార్ AWARD',
        subheading: 'తెలుగులో కంటెంట్ సృష్టించండి, ప్రేక్షకులను పెంచుకోండి మరియు ఆర్జించండి. స్టార్ హిందీస్ నెట్వర్క్ లో చేరండి.',
        ctaWatch: 'పరిచయం వీడియో చూడండి',
        ctaJoin: 'స్టార్ హిందీస్ Along ಯజమానిగా చేరండి',
      },
      about: {
        heading: 'స్టార్ హిందీస్ తెలుగు గురించి',
        body: 'తెలుగు మాట్లాడే సృష్టికర్తలు, వ్యాపార యజమానులు మరియు డిజిటల్ ಆಸಕ್ತుల కోసం ఒక వేదిక. తమ భాషలో வளించండి.',
      },
      creator: {
        heading: 'సృష్టికర్తగా చేరండి',
        cta: 'సృష్టికర్తగా అప్లయ్ చేయండి',
      },
      business: {
        heading: 'వ్యాపారాన్ని నమోదు చేయండి',
        cta: 'వ్యాపార రిజిస్ట్రేషన్',
      },
      join: {
        heading: 'స్టార్ హిందీస్ Along చేరండి',
        subheading: 'మీ భాషలో இலவசంగా చేరండి మరియు మీ డిజిటల్ స్టార్ AWARD నిర్మించండి.',
      },
      footer: {
        networkLabel: 'స్టార్ హిందీస్ నెట్వర్క్',
        tagline: 'మీ భాషలో డిజిటల్ స్టార్ AWARD AWARD.',
      },
    },
  },
  {
    languageCode: 'ta',
    languageName: 'Tamil',
    nativeLanguageName: 'தமிழ்',
    subdomain: 'ta',
    nativeStarHindisName: 'ஸ்டார் ஹிந்திஸ்',
    description: 'இந்தியாவின் மிகப்பெரிய பன்மொழி டிஜிட்டல் மீடியா மற்றும் வருவாய் சுற்றுச்சூழல் மண்டலம்.',
    seoTitle: 'ஸ்டார் ஹிந்திஸ் தமிழ் | டிஜிட்டல் ஸ்டார் AWARD',
    seoDescription: 'ஸ்டார் ஹிந்திஸ் தமிழ் — தமிழில் டிஜிட்டல் படைப்பாளிகளுக்கான ஒரு پلیட்ட்பார்ம். இணைப்பு, படைப்பு மற்றும் வருமானம்.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisTamil',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 5,
    content: {
      hero: {
        heading: 'ஒவ்வொரு இந்தியரும் டிஜிட்டல் ஸ்டார் AWARD',
        subheading: 'தமிழில் கంటெண்ட் சృష்டி செய்யுங்கள், പ്രേക്ഷಕರನ್ನು பெறுங்கள் மற்றும் லாபம் సంపादிக்குங்கள். ஸ்டார் ஹிந்திஸ் நெட்வொர்க்கில் சேருங்கள்.',
        ctaWatch: 'அமர்வு வீடியோ தெาชுங்கள்',
        ctaJoin: 'ஸ்டார் ஹிந்திஸ் Along யাজமானిగా சேருங்கள்',
      },
      about: {
        heading: 'ஸ்டார் ஹிந்திஸ் தமிழ் பற்றி',
        body: 'தமிழ் பேசும் படைப்பாளிகள், தொழிலதிபர்கள் மற்றும் டிஜிட்டல் ஆசிரியர்களுக்கான ஒரு پلیட்ட்பார்ம். உங்கள் மொழியில் வளருங்கள்.',
      },
      creator: {
        heading: 'இடpaceாளர்LA як 뜻을드라',
        cta: 'இடpace LAராக விண்ணப்பிக்கவும்',
      },
      business: {
        heading: 'தொழிலை பதிவு செய்யுங்கள்',
        cta: 'தொழில் பதிவுசெய்தல்',
      },
      join: {
        heading: 'ஸ்டார் ஹிந்திஸ் Along சேருங்கள்',
        subheading: 'உங்கள் மொழியில் இலவசமாக சேருங்கள் மற்றும் உங்கள் டிஜிட்டல் ஸ்டார் AWARD నిర్మியுங்கள்.',
      },
      footer: {
        networkLabel: 'ஸ்டார் ஹிந்திஸ் நெட்வொர்க்',
        tagline: 'உங்கள் மொழியில் டிஜிட்டல் ஸ்டார் AWARD.',
      },
    },
  },
  {
    languageCode: 'kn',
    languageName: 'Kannada',
    nativeLanguageName: 'ಕನ್ನಡ',
    subdomain: 'kn',
    nativeStarHindisName: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್',
    description: 'ಭಾರತದಲ್ಲಿ ಅತೀ ದೊಡ್ಡ ಬಹುಭಾಷಾ ಡಿಜಿಟಲ್ ಮೀಡಿಯಾ ಮತ್ತು లಾಭಾವಹಣ ecology.',
    seoTitle: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್ ಕನ್ನಡ | ಡಿಜಿಟಲ್ ಸ್ಟಾರ್ AWARD',
    seoDescription: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್ ಕನ್ನಡ — ಕನ್ನಡದಲ್ಲಿ ಡಿಜಿಟல் ಸೃಷ್ಟಿಕರ್ತలಿಗೊಂದು ವೇದಿಕಲು. ಜોડಿಸಿಕೊಳ್ಳಿ, ಸೃಷ್ಟಿಸಿ ಮತ್ತು ಸಂಪಾದಿಸಿ.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisKannada',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 6,
    content: {
      hero: {
        heading: 'ಪ್ರತಿ ಭಾರತೀಯರೂ ಡಿಜಿಟಲ್ ಸ್ಟಾರ್ AWARD',
        subheading: 'ಕನ್ನಡದಲ್ಲಿ ಕಂಟೆಂಟ್ ಸೃಷ್ಟಿಸಿ, ವೀಕ್ಷಕರನ್ನು zdobyваць ಮತ್ತು LarssonLA ಇ graphic setzen.',
        ctaWatch: 'ಪರಿಚಯ ವೀಡಿಯೋ ನೋಡಿ',
        ctaJoin: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್ Along ಯಜಮಾನಿಗೆ ಸೇರು',
      },
      about: {
        heading: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್ ಕನ್ನಡ ಬಗ್ಗೆ',
        body: 'ಕನ್ನಡ ಮಾತನಾಡುವ ಸೃಷ್ಟಿಕರ್ತలు, ವ業ಜಮಾನರು ಮತ್ತು ಡಿಜಿಟಲ್ ಆಸಕ್ತులಿಗೊಂದು ವೇದಿಕಲು. ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಬೆಳೆಯಿರಿ.',
      },
      creator: {
        heading: 'ಸೃಷ್ಟಕರವಾಗಿ சேரಿ',
        cta: 'ಸೃಷ್ಟಕರಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
      },
      business: {
        heading: 'ವ್ಯಾಪಾರವನ್ನೂ ನೋಂದಣೀಟ್ ಮಾಡಿ',
        cta: 'ವ್ಯಾಪಾರ ನೋಂದಣೀಟ್',
      },
      join: {
        heading: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್ Along ಸೇರು',
        subheading: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ مفت shakes:: 켭ಿ சேரೂ ಮತ್ತು ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸ್ಟಾರ್ AWARD ನಿರ್ಮಿಸಿ.',
      },
      footer: {
        networkLabel: 'ಸ್ಟಾರ್ ಹಿಂದಿಸ್ ನೆಟ್‌ವರ್ಕ್',
        tagline: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಡಿಜಿಟಲ್ ಸ್ಟಾರ್ AWARD.',
      },
    },
  },
  {
    languageCode: 'ml',
    languageName: 'Malayalam',
    nativeLanguageName: 'മലയാളം',
    subdomain: 'ml',
    nativeStarHindisName: 'സ്റ്റാർ ഹിന്ദിസ്',
    description: 'ഇന്ത്യയിലെ ഏറ്റവും വലിയ ബഹുഭാഷാ ഡിജിറ്റൽ മീഡിയയും മൊനറ്റൈസേഷൻ ഇക്കോസിസ്റ്റവുമാണ്.',
    seoTitle: 'സ്റ്റാർ ഹിന്ദിസ് മലയാളം | ഡിജിറ്റൽ 스타 AWARD',
    seoDescription: 'സ്റ്റാർ ഹിന്ദിസ് മലയാളം — മലയാളത്തിൽ ഡിജിറ്റൽ സൃഷ്ടികൾക്ക് ഒരു پلیറ്റ്ബാർമ്മ. ബന്ധപ്പെടുക, സൃഷ്ടിക്കുക և ScotlandLA.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisMalayalam',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 7,
    content: {
      hero: {
        heading: 'ഓരോ ഇന്ത്യക്കാരനും ഡിജിറ്റൽ ஸ്റ്റാർ AWARD',
        subheading: 'മലയാളത്തിൽ കണ്ടന്റ് സൃഷ്ടിക്കുക, പ്രേക്ഷകരെ increasingLA ചെയ്യുക এবং ScotlandLA ചെയ്യുക. സ്റ്റാർ ഹിന്ദിസ് നെറ്റ്വർക്കിൽ കൈവരിക്കുക.',
        ctaWatch: 'പരಿಚയ വീഡിയോ കാണുക',
        ctaJoin: 'സ്റ്റാർ ഹിന്ദിസ് Along യജമാനിയായി ചേരുക',
      },
      about: {
        heading: 'സ്റ്റാർ ഹിന്ദിസ് മലയാളം பற்றி',
        body: 'മലയാളം സംസാരിക്കുന്ന സൃഷ്ടികൾക്ക് ഒരു پلیറ്റ്ബാർമ്മ. നിങ്ങളുടെ ഭാഷയിൽ വളരുക.',
      },
      creator: {
        heading: 'സൃഷ്ടിയായ ചേര്',
        cta: 'സൃഷ്ടിയായി അപേക്ഷിക്കുക',
      },
      business: {
        heading: 'വ്യവസയವನ್ನು രജിസ്റ്റർ ചെയ്യുക',
        cta: 'വ്യവസയ രജിസ്റ്ററൻ',
      },
      join: {
        heading: 'സ്റ്റാർ ഹിന്ദിസ് Along ചേരുക',
        subheading: 'നിങ്ങളുടെ ഭാഷയിൽ مفت μαζί ചേരുക و നിങ്ങളുടെ ഡിജിറ്റൽ ス്റ്റാർ AWARD നിർമ്മിക്കുക.',
      },
      footer: {
        networkLabel: 'സ്റ്റാർ ഹിന്ദിസ് നെറ്റ്വർക്ക്',
        tagline: 'നിങ്ങളുടെ ഭാഷയിൽ ഡിജിറ്റൽ ス്റ്റാർ AWARD.',
      },
    },
  },
  {
    languageCode: 'mr',
    languageName: 'Marathi',
    nativeLanguageName: 'मराठी',
    subdomain: 'mr',
    nativeStarHindisName: 'स्टार हिंदीस',
    description: 'भारतातील सर्वात मोठी बहुभाषी डिजिटल मीडिया आणि वित्तीय परिसंस्था.',
    seoTitle: 'स्टार हिंदीस मराठी | डिजिटल स्टार AWARD',
    seoDescription: 'स्टार हिंदीस मराठी — मराठीमधील डिजिटल सृजनकारांकरिता एक प्लॅटफॉर्म. कनेक्ट करा, सृजित करा आणि कमवा.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisMarathi',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 8,
    content: {
      hero: {
        heading: 'प्रत्येक भारतीय डिजिटल स्टार AWARD',
        subheading: 'मराठीमध्ये content तयार करा, प्रेक्षक वाढवा आणि कमवा. स्टार हिंदीस नेटवर्कमध्ये सामील व्हा.',
        ctaWatch: 'परिचय व्हिडिओ पहा',
        ctaJoin: 'स्टार हिंदीस Along सदस्य बनका',
      },
      about: {
        heading: 'स्टार हिंदीस मराठी बद्दल',
        body: 'मराठी बोलणारी सृजनकारांसाठी एक प्लॅटफॉर्म. तुमच्या भाषेत वाढा.',
      },
      creator: {
        heading: 'सृजनकार बनका सामील व्हा',
        cta: 'सृजनकार बनक्या अर्ज करा',
      },
      business: {
        heading: 'व्यवसाय नोंदणी करा',
        cta: 'व्यवसाय नोंदणी',
      },
      join: {
        heading: 'स्टार हिंदीस Along सामील व्हा',
        subheading: 'तुमच्या भाषेत मुक्तपणे सामील व्हा आणि तुमचा डिजिटल स्टार AWARD बांधा.',
      },
      footer: {
        networkLabel: 'स्टार हिंदीस नेटवर्क',
        tagline: 'तुमच्या भाषेत डिजिटल स्टार AWARD.',
      },
    },
  },
  {
    languageCode: 'gu',
    languageName: 'Gujarati',
    nativeLanguageName: 'ગુજરાતી',
    subdomain: 'gu',
    nativeStarHindisName: 'સ્ટાર હિન્દિસ',
    description: 'ભારતમાં સૌથી મોટી બહુભાષી ડિજિટલ મીડિયા અને નફાકારક ઇકોસિસ્ટમ.',
    seoTitle: 'સ્ટાર હિન્દિસ ગુજરાતી | ડિજિટલ સ્ટાર AWARD',
    seoDescription: 'સ્ટાર હિન્દિસ ગુજરાતી — ગુજરાતીમાં ડિજિટલ સર્જનકારો માટે એક પ્લેટફોર્મ. જોડાઓ, બનાવો અને કમાઓ.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisGujarati',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 9,
    content: {
      hero: {
        heading: 'દરેક ભારતીય ડિજિટલ સ્ટાર AWARD',
        subheading: 'ગુજરાતીમાં કન્ટેન્ટ બનાવો, દર્શકો વધારો અને કમાઓ. સ્ટાર હિન્દિસ નેટવર્કમાં જોડાઓ.',
        ctaWatch: 'પરિચય વીડિયો જુઓ',
        ctaJoin: 'સ્ટાર હિન્દિસ Along સભ્ય બનવા',
      },
      about: {
        heading: 'સ્ટાર હિન્દિસ ગુજરાતી વિશે',
        body: 'ગુજરાતી બોલાવતી સર્જનકારો માટે એક પ્લેટફોર્મ. તમારી ભાષામાં વૃદ્ધિ મેળવો.',
      },
      creator: {
        heading: 'સર્જનકાર બનવા જોડાઓ',
        cta: 'સર્જનકાર તરીકે અરજી કરો',
      },
      business: {
        heading: 'વ્યવસાય નોંધણી કરો',
        cta: 'વ્યવસાય નોંધણી',
      },
      join: {
        heading: 'સ્ટાર હિન્દિસ Along જોડાઓ',
        subheading: 'તમારી ભાષામાં મફતમાં જોડાઓ અને તમારો ડિજિટલ સ્ટાર AWARD બનાવો.',
      },
      footer: {
        networkLabel: 'સ્ટાર હિન્દિસ નેટવર્ક',
        tagline: 'તમારી ભાષામાં ડિજિટલ સ્ટાર AWARD.',
      },
    },
  },
  {
    languageCode: 'pa',
    languageName: 'Punjabi',
    nativeLanguageName: 'ਪੰਜਾਬੀ',
    subdomain: 'pa',
    nativeStarHindisName: 'ਸਟਾਰ ਹਿੰਦਿਸ',
    description: 'ਭਾਰਤ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਬਹੁਭਾਸ਼ੀ ਡਿਜੀਟਲ ਮੀਡੀਆ ਅਤੇ ਕਮਾਈ ਇਕੋਸਿਸਟਮ.',
    seoTitle: 'ਸਟਾਰ ਹਿੰਦਿਸ ਪੰਜਾਬੀ | ਡਿਜੀਟਲ ਸਟਾਰ AWARD',
    seoDescription: 'ਸਟਾਰ ਹਿੰਦਿਸ ਪੰਜਾਬੀ — ਪੰਜਾਬੀ ਵਿੱਚ ਡਿਜੀਟਲ ਸਿਰਜਣਹਾਰਾਂ ਲਈ ਇੱਕ ਪਲੇਟਫਾਰਮ. ਜੁੜੋ, ਬਣਾਓ ਅਤੇ ਕਮਾਓ.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisPunjabi',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 10,
    content: {
      hero: {
        heading: 'ਹਰ ਭਾਰਤੀ ਡਿਜੀਟਲ ਸਟਾਰ AWARD',
        subheading: 'ਪੰਜਾਬੀ ਵਿੱਚ ਕੰਟੈਂਟ ਬਣਾਓ, ਦਰਸ਼ਕ ਵਧਾਓ ਅਤੇ ਕਮਾਓ. ਸਟਾਰ ਹਿੰਦਿਸ ਨੈੱਟਵਰਕ ਵਿੱਚ ਜੁੜੋ.',
        ctaWatch: 'ਪਰਿਚਯ ਵੀਡੀਓ ਦੇਖੋ',
        ctaJoin: 'ਸਟਾਰ ਹਿੰਦਿਸ Along ਮੈਂਬਰ ਬਣੋ',
      },
      about: {
        heading: 'ਸਟਾਰ ਹਿੰਦਿਸ ਪੰਜਾਬੀ ਬਾਰੇ',
        body: 'ਪੰਜਾਬੀ ਬੋਲਣ ਵਾਲੇ ਸਿਰਜਣਹਾਰਾਂ ਲਈ ਇੱਕ ਪਲੇਟਫਾਰਮ. ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਵਧੋ.',
      },
      creator: {
        heading: 'ਸਿਰਜਣਹਾਰ ਬਣਕੇ ਜੁੜੋ',
        cta: 'ਸਿਰਜਣਹਾਰ ਵਜੋਂ ਅਰਜ਼ੀ ਦਿਓ',
      },
      business: {
        heading: 'ਕਾਰੋਬਾਰ ਦਰਜ ਕਰਵਾਓ',
        cta: 'ਕਾਰੋਬਾਰ ਦਰਜ ਕਰਵਾਓ',
      },
      join: {
        heading: 'ਸਟਾਰ ਹਿੰਦਿਸ Along ਜੁੜੋ',
        subheading: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਮੁਫ਼ਤ ਵਿੱਚ ਜੁੜੋ ਅਤੇ ਆਪਣਾ ਡਿਜੀਟਲ ਸਟਾਰ AWARD ਬਣਾਓ.',
      },
      footer: {
        networkLabel: 'ਸਟਾਰ ਹਿੰਦਿਸ ਨੈੱਟਵਰਕ',
        tagline: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਡਿਜੀਟਲ ਸਟਾਰ AWARD.',
      },
    },
  },
  {
    languageCode: 'bn',
    languageName: 'Bengali',
    nativeLanguageName: 'বাংলা',
    subdomain: 'bn',
    nativeStarHindisName: 'স্টার হিন্দিস',
    description: 'ভারতের বৃহৎ বহুভাষিক ডিজিটাল মিডিয়া ওauthorizedBCS इकोসিস্টেম.',
    seoTitle: 'স্টার হিন্দিস বাংলা | ডিজিটাল 스타 AWARD',
    seoDescription: 'স্টার হিন্দিস বাংলা — বাংলায় ডিজিটাল সৃষ্টিশೀলদের জন্য একটি প্ল্যাটফর্ম. যুক্ত হন, সৃষ্টি করুন এবং আয় করুন.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisBengali',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 11,
    content: {
      hero: {
        heading: 'প্রত্যেক भारतीय ডিজিটাল 스타 AWARD',
        subheading: 'বাংলায় কন্টেন্ট তৈরি করুন, দর্শক বাড়ান এবং আয় করুন. স্টার হিন্দিস নেটওয়ার্কে যোগ দিন.',
        ctaWatch: 'পরিচয় ভিডিও দেখুন',
        ctaJoin: 'স্টার হিন্দিস Along সদস্য হোন',
      },
      about: {
        heading: 'স্টার হিন্দিস বাংলা সম্পর্কে',
        body: 'বাংলা ভাষী সৃজনশীলদের জন্য একটি প্ল্যাটফর্ম. আপনার ভাষায় বেড়ে উঠুন.',
      },
      creator: {
        heading: 'স্রষ্টা হিসেবে যোগ দিন',
        cta: 'স্রষ্টা হিসেবে আবেদন করুন',
      },
      business: {
        heading: 'ব্যবসা নিবন্ধন করুন',
        cta: 'ব্যবসা নিবন্ধন',
      },
      join: {
        heading: 'স্টার হিন্দিস Along যোগ দিন',
        subheading: 'আপনার ভাষায় বিনামূল্যে যোগ দিন এবং আপনার ডিজিটাল 스타 AWARD তৈরি করুন.',
      },
      footer: {
        networkLabel: 'স্টার হিন্দিস নেটওয়ার্ক',
        tagline: 'আপনার ভাষায় ডিজিটাল 스타 AWARD.',
      },
    },
  },
  {
    languageCode: 'or',
    languageName: 'Odia',
    nativeLanguageName: 'ଓଡ଼ିଆ',
    subdomain: 'or',
    nativeStarHindisName: 'ଷ୍ଟାର ହିନ୍ଦିସ',
    description: 'ଭାରତର ବିଶାଳତମ ବହୁଭାଷା ଡିଜିଟାଲ ମିଡ଼ିଆ ଓ ମଲାଇଜେସନ ଇକୋସିଷ୍ଟମ.',
    seoTitle: 'ଷ୍ଟାର ହିନ୍ଦିସ ଓଡ଼ିଆ | ଡିଜିଟାଲ ଷ୍ଟାର AWARD',
    seoDescription: 'ଷ୍ଟାର ହିନ୍ଦିସ ଓଡ଼ିଆ — ଓଡ଼ିଆରେ ଡିଜିଟାଲ ସୃଷ୍ଟିକର୍ତ୍ତାଙ୍କ ପାଇଁ ଏକ ପ୍ଲାଟଫର୍ମ. ଯୋଡ଼ନ୍ତୁ, ସୃଷ୍ଟି କରନ୍ତୁ ଓ ଆୟ କରନ୍ତୁ.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisOdia',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 12,
    content: {
      hero: {
        heading: 'ପ୍ରତ୍ୟେକ ଭାରତୀୟ ଡିଜିଟାଲ ଷ୍ଟାର AWARD',
        subheading: 'ଓଡ଼ିଆରେ କଣ୍ଟେଣ୍ଟ ସୃଷ୍ଟି କରନ୍ତୁ, ଦର୍ଶକ ବଢାନ୍ତୁ ଏବଂ ଆୟ କରନ୍ତୁ. ଷ୍ଟାର ହିନ୍ଦିସ ନେଟୱାର୍କରେ ଯୋଗ ଦିଅନ୍ତୁ.',
        ctaWatch: 'ପରିଚୟ ଭିଡିଓ ଦେଖନ୍ତୁ',
        ctaJoin: 'ଷ୍ଟାର ହିନ୍ଦିସ Along ସଦସ୍ୟ ହେବା',
      },
      about: {
        heading: 'ଷ୍ଟାର ହିନ୍ଦିସ ଓଡ଼ିଆ ବିଷୟରେ',
        body: 'ଓଡ଼ିଆ କହୁଥିବା ସୃଷ୍ଟିକର୍ତ୍ତାଙ୍କ ପାଇଁ ଏକ ପ୍ଲାଟଫର୍ମ. ଆପଣଙ୍କ ଭାଷାରେ ବଢନ୍ତୁ.',
      },
      creator: {
        heading: 'ସୃଷ୍ଟିକର୍ତ୍ତା ଭାବେ ଯୋଗ ଦିଅନ୍ତୁ',
        cta: 'ସୃଷ୍ଟିକର୍ତ୍ତା ଭାବେ ଆବେଦନ କରନ୍ତୁ',
      },
      business: {
        heading: 'ବ୍ୟବସାୟ ନିବେଦନ କରନ୍ତୁ',
        cta: 'ବ୍ୟବସାୟ ନିବେଦନ',
      },
      join: {
        heading: 'ଷ୍ଟାର ହିନ୍ଦିସ Along ଯୋଗ ଦିଅନ୍ତୁ',
        subheading: 'ଆପଣଙ୍କ ଭାଷାରେ ମାଗଣାରେ ଯୋଗ ଦିଅନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ଡିଜିଟାଲ ଷ୍ଟାର AWARD ନିର୍ମାଣ କରନ୍ତୁ.',
      },
      footer: {
        networkLabel: 'ଷ୍ଟାର ହିନ୍ଦିସ ନେଟୱାର୍କ',
        tagline: 'ଆପଣଙ୍କ ଭାଷାରେ ଡିଜିଟାଲ ଷ୍ଟାର AWARD.',
      },
    },
  },
  {
    languageCode: 'as',
    languageName: 'Assamese',
    nativeLanguageName: 'অসমীয়া',
    subdomain: 'as',
    nativeStarHindisName: 'ষ্টাৰ হিন্দিছ',
    description: 'ভাৰতৰ grootste ବହୁଭାଷା ଡିଜିଟାଲ ମିଡ଼ିଆ ଓ ମଲାଇଜେସନ ଇକୋସିଷ୍ଟମ.',
    seoTitle: 'ষ্টাৰ হিন্দিছ অসমীয়া | ଡିଜିଟାଲ ଷ୍ଟାର AWARD',
    seoDescription: 'ষ্টাৰ হিন্দিছ অসমীয়া — অসমীয়াত ডিজিটাল সৃষ্টিশীলদের জন্য একটি প্ল্যাটফর্ম. যুক্ত হন, সৃষ্টি করুন এবং আয় করুন.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisAssamese',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 13,
    content: {
      hero: {
        heading: 'প্ৰত্যভিলাশী ଡିଜିଟାଲ ଷ୍ଟାର AWARD',
        subheading: 'অসমীয়ায় কন্টেন্ট তৈরি করুন, দর্শক বাড়ান এবং আয় করুন. স্টার হিন্দিস নেটওয়ার্কে যোগ দিন.',
        ctaWatch: 'পাৰিচয় ভিডিও দেখুন',
        ctaJoin: 'ষ্টাৰ হিন্দিছ Along সদস্য হোন',
      },
      about: {
        heading: 'ষ্টাৰ হিন্দিছ অসমীয়া সম্পর্কে',
        body: 'অসমীয়া ভাষীর সৃজনশীলদের জন্য একটি প্ল্যাটফর্ম. আপনার ভাষায় বেড়ে উঠুন.',
      },
      creator: {
        heading: 'স্রষ্টা হিস্বে যোগ দিন',
        cta: 'স্রষ্টা হিস্বে আবেদন করুন',
      },
      business: {
        heading: 'ব্যবসা নিবন্ধন করুন',
        cta: 'ব্যবসা নিবন্ধন',
      },
      join: {
        heading: 'ষ্টাৰ হিন্দিছ Along যোগ দিন',
        subheading: 'আপনার ভাষায় বিনামূল্যে যোগ দিন এবং আপনার ডিজিটাল 스타 AWARD তৈরি করুন.',
      },
      footer: {
        networkLabel: 'ষ্টাৰ হিন্দিছ নেটওয়ার্ক',
        tagline: 'আপনার ভাষায় ডিজিটাল 스타 AWARD.',
      },
    },
  },
  {
    languageCode: 'ar',
    languageName: 'العربية',
    nativeLanguageName: 'العربية',
    subdomain: 'ar',
    nativeStarHindisName: 'ستار هِنديس',
    description: 'أكبر نظام بيئي رقمي متعدد اللغات في الهند.',
    seoTitle: 'ستار هِنديس عربية | أصبح نجمًا رقميًا',
    seoDescription: 'ستار هِنديس عربية — منصة للمبدعين الرقميين في الهند. تواصل، أنشئ واربح.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisArabic',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'rtl',
    sortOrder: 14,
    content: {
      hero: {
        heading: 'حيث يصبح كل هندي نجمًا رقميًا',
        subheading: 'أنشئ محتوى باللغة العربية، وازداد جمهورك واربح. انضم إلى شبكة ستار هِنديس.',
        ctaWatch: 'شاهد الفيديو التعريفي',
        ctaJoin: 'انضم إلى ستار هِنديس',
      },
      about: {
        heading: 'عن ستار هِنديس عربية',
        body: 'منصة للمبدعين الرقميين ورجال الأعمال والهواة الناطقين بالعربية في الهند. نموا بلغتكم.',
      },
      creator: {
        heading: 'انضم كمبدع',
        cta: 'تقدم كمنشئ محتوى',
      },
      business: {
        heading: 'سجل نشاطك التجاري',
        cta: 'تسجيل النشاط التجاري',
      },
      join: {
        heading: 'انضم إلى ستار هِنديس',
        subheading: 'انضم مجانًا بلغتك وابنِ نجمتك الرقمية.',
      },
      footer: {
        networkLabel: 'شبكة ستار هِنديس',
        tagline: 'اصبح نجمًا رقميًا بلغتك.',
      },
    },
  },
  {
    languageCode: 'fa',
    languageName: 'فارسی',
    nativeLanguageName: 'فارسی',
    subdomain: 'fa',
    nativeStarHindisName: 'ستار هندیس',
    description: 'بزرگترین ایکوسیستم دیجیتال چندزبانه در هند.',
    seoTitle: 'ستار هندیس فارسی |成为 ستاره دیجیتال',
    seoDescription: 'ستار هندیس فارسی — یک پلتفرم برای Designerهای دیجیتال در هند. اتصال، ساخت و درآمد.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisPersian',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'rtl',
    sortOrder: 15,
    content: {
      hero: {
        heading: 'جایی که هر هندی استار دیجیتال می‌شود',
        subheading: 'محتوا به زبان فارسی بسازید، مخاطبان خود را افزایش دهید و درآمد کسب کنید. به شبکه ستار هندیس بپیوندید.',
        ctaWatch: 'ویدیو معرفي را ببینید',
        ctaJoin: 'به ستار هندیس بپیوندید',
      },
      about: {
        heading: 'درباره ستار هندیس فارسی',
        body: 'یک پلتفرم برای خالقان دیجیتال،�果 و علاقه‌مندان به زبان فارسی در هند. به زبان خود رشد کنید.',
      },
      creator: {
        heading: 'به عنوان خالقان بپیوندید',
        cta: 'درخواست خالقان',
      },
      business: {
        heading: 'ثبت کسب و کار',
        cta: 'ثبت کسب و کار',
      },
      join: {
        heading: 'به ستار هندیس بپیوندید',
        subheading: 'به زبان خود به رایگان بپیوندید و استار دیجیتال خود را بسازید.',
      },
      footer: {
        networkLabel: 'شبکه ستار هندیس',
        tagline: 'به زبان خود استار دیجیتال شوید.',
      },
    },
  },
  {
    languageCode: 'fr',
    languageName: 'Français',
    nativeLanguageName: 'Français',
    subdomain: 'fr',
    nativeStarHindisName: 'Star Hindis Français',
    description: "Le plus grand écosystème numérique multilingue d'Inde.",
    seoTitle: 'Star Hindis Français | Devenez une Star Digitale',
    seoDescription: 'Star Hindis Français — Une plateforme pour les créateurs numériques en Inde. Connectez-vous, créez et gagnez.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisFrench',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 16,
    content: {
      hero: {
        heading: 'Où chaque Indien devient une Star Digitale',
        subheading: 'Créez du contenu en français, développez votre audience et gagnez. Rejoignez le réseau Star Hindis.',
        ctaWatch: 'Regarder la vidéo de présentation',
        ctaJoin: 'Rejoindre Star Hindis',
      },
      about: {
        heading: 'À propos de Star Hindis Français',
        body: 'Une plateforme pour les créateurs, entrepreneurs et passionnés numériques francophones en Inde.',
      },
      creator: {
        heading: 'Rejoindre en tant que Créateur',
        cta: 'Postuler comme Créateur',
      },
      business: {
        heading: 'Enregistrer une Entreprise',
        cta: 'Enregistrement entreprise',
      },
      join: {
        heading: 'Rejoindre Star Hindis',
        subheading: 'Rejoignez gratuitement dans votre langue et construisez votre star digitale.',
      },
      footer: {
        networkLabel: 'RÉSEAU STAR HINDIS',
        tagline: 'Devenez une Star Digitale dans votre langue.',
      },
    },
  },
  {
    languageCode: 'de',
    languageName: 'Deutsch',
    nativeLanguageName: 'Deutsch',
    subdomain: 'de',
    nativeStarHindisName: 'Star Hindis Deutsch',
    description: 'Indiens größtes mehrsprachiges digitales Medien- & Monetarisierungssystem.',
    seoTitle: 'Star Hindis Deutsch | Werde zum Digital Star',
    seoDescription: 'Star Hindis Deutsch — Eine Plattform für digitale Kreative in Indien. Vernetze dich, erstelle und verdiene.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisGerman',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 17,
    content: {
      hero: {
        heading: 'Wo jeder Inder zum Digital Star wird',
        subheading: 'Erstelle Inhalte auf Deutsch, gewinne Zuschauer und verdiene. Werde Teil des Star Hindis Netzwerks.',
        ctaWatch: 'Einführungsvideo ansehen',
        ctaJoin: 'Star Hindis beitreten',
      },
      about: {
        heading: 'Über Star Hindis Deutsch',
        body: 'Eine Plattform für deutschsprachige Kreative, Unternehmer und digitale Enthusiasten in Indien.',
      },
      creator: {
        heading: 'Als Kreative:r beitreten',
        cta: 'Als Kreative:r bewerben',
      },
      business: {
        heading: 'Geschäft registrieren',
        cta: 'Geschäftsregistrierung',
      },
      join: {
        heading: 'Star Hindis beitreten',
        subheading: 'Kostenlos in deiner Sprache beitreten und deinen Digital Star aufbauen.',
      },
      footer: {
        networkLabel: 'STAR HINDIS NETZWERK',
        tagline: 'Werde zum Digital Star in deiner Sprache.',
      },
    },
  },
  {
    languageCode: 'es',
    languageName: 'Español',
    nativeLanguageName: 'Español',
    subdomain: 'es',
    nativeStarHindisName: 'Star Hindis Español',
    description: 'El ecosistema digital multilingüe más grande de la India.',
    seoTitle: 'Star Hindis Español | Conviértete en una Estrella Digital',
    seoDescription: 'Star Hindis Español — Una plataforma para creadores digitales en la India. Conéctate, crea y gana.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisSpanish',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 18,
    content: {
      hero: {
        heading: 'Donde cada indio se convierte en una Estrella Digital',
        subheading: 'Crea contenido en español, haz crecer tu audiencia y gana. Únete a la red Star Hindis.',
        ctaWatch: 'Ver video de introducción',
        ctaJoin: 'Únete a Star Hindis',
      },
      about: {
        heading: 'Acerca de Star Hindis Español',
        body: 'Una plataforma para creadores, emprendedores y entusiastas digitales hispanohablantes en la India.',
      },
      creator: {
        heading: 'Únete como Creador',
        cta: 'Solicitar como Creador',
      },
      business: {
        heading: 'Registrar Negocio',
        cta: 'Registro de negocio',
      },
      join: {
        heading: 'Únete a Star Hindis',
        subheading: 'Únete gratis en tu idioma y construye tu estrella digital.',
      },
      footer: {
        networkLabel: 'RED STAR HINDIS',
        tagline: 'Conviértete en una Estrella Digital en tu idioma.',
      },
    },
  },
  {
    languageCode: 'pt',
    languageName: 'Português',
    nativeLanguageName: 'Português',
    subdomain: 'pt',
    nativeStarHindisName: 'Star Hindis Português',
    description: 'O maior ecossistema digital multilíngue da Índia.',
    seoTitle: 'Star Hindis Português | Torne-se uma Estrela Digital',
    seoDescription: 'Star Hindis Português — Uma plataforma para criadores digitais na Índia. Conecte-se, crie e ganhe.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisPortuguese',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 19,
    content: {
      hero: {
        heading: 'Onde todo indiano se torna uma Estrela Digital',
        subheading: 'Crie conteúdo em português, faça crescer sua audiência e ganhe. Junte-se à rede Star Hindis.',
        ctaWatch: 'Assistir vídeo de introdução',
        ctaJoin: 'Junte-se ao Star Hindis',
      },
      about: {
        heading: 'Sobre Star Hindis Português',
        body: 'Uma plataforma para criadores, empreendedores e entusiastas digitais de língua portuguesa na Índia.',
      },
      creator: {
        heading: 'Junte-se como Criador',
        cta: 'Inscrever-se como Criador',
      },
      business: {
        heading: 'Registrar Negócio',
        cta: 'Registro de negócio',
      },
      join: {
        heading: 'Junte-se ao Star Hindis',
        subheading: 'Junte-se gratuitamente no seu idioma e construa sua estrela digital.',
      },
      footer: {
        networkLabel: 'REDE STAR HINDIS',
        tagline: 'Torne-se uma Estrela Digital no seu idioma.',
      },
    },
  },
  {
    languageCode: 'zh',
    languageName: '中文',
    nativeLanguageName: '中文',
    subdomain: 'zh',
    nativeStarHindisName: '星辉印地斯',
    description: '印度最大的多语言数字媒体和货币化生态系统.',
    seoTitle: '星辉印地斯中文 | 成为数字明星',
    seoDescription: '星辉印地斯中文 — 面向印度数字创作者的平台。连接、创作、赚取。',
    youtubeUrl: 'https://www.youtube.com/@StarHindisChinese',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 20,
    content: {
      hero: {
        heading: '每个印度人都成为数字明星的地方',
        subheading: '用中文创作内容，扩大受众并赚取收入。加入星辉印地斯网络。',
        ctaWatch: '观看介绍视频',
        ctaJoin: '加入星辉印地斯',
      },
      about: {
        heading: '关于星辉印地斯中文',
        body: '面向印度中文使用者的数字创作者、企业家和爱好者的平台。',
      },
      creator: {
        heading: '以创作者身份加入',
        cta: '作为创作者申请',
      },
      business: {
        heading: '注册企业',
        cta: '企业注册',
      },
      join: {
        heading: '加入星辉印地斯',
        subheading: '免费以您的语言加入并建立您的数字明星。',
      },
      footer: {
        networkLabel: '星辉印地斯网络',
        tagline: '用您的语言成为数字明星。',
      },
    },
  },
  {
    languageCode: 'tr',
    languageName: 'Türkçe',
    nativeLanguageName: 'Türkçe',
    subdomain: 'tr',
    nativeStarHindisName: 'Star Hindis Türkçe',
    description: 'Hindistan’ın en büyük çok dilli dijital medya ve para kazanma ekosistemi.',
    seoTitle: 'Star Hindis Türkçe | Dijital Yıldız Olun',
    seoDescription: 'Star Hindis Türkçe — Hindistan’ıçin dijital yaratıcılar için bir platform. Bağlanın, yaratın ve kazanın.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisTurkish',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 21,
    content: {
      hero: {
        heading: 'Her Hintli’nin Dijital Yıldız Olduğu Yer',
        subheading: 'Türkçe içerik oluşturun, izleyicinizi büyütün ve kazanın. Star Hindis ağına katılın.',
        ctaWatch: 'Tanıtım videosunu izleyin',
        ctaJoin: 'Star Hindis’e katılın',
      },
      about: {
        heading: 'Star Hindis Türkçe Hakkında',
        body: 'Türkçe konuşan yaratıcılar, girişimciler ve dijital tutkunlar için bir platform.',
      },
      creator: {
        heading: 'Yaratıcı olarak katılın',
        cta: 'Yaratıcı olarak başvuru yapın',
      },
      business: {
        heading: 'İş kaydı yapın',
        cta: 'İş kaydı',
      },
      join: {
        heading: 'Star Hindis’e katılın',
        subheading: 'Ücretsiz dilinizde katılın ve dijital yıldızınızı oluşturun.',
      },
      footer: {
        networkLabel: 'STAR HINDIS AĞI',
        tagline: 'Dilinizde dijital yıldız olun.',
      },
    },
  },
  {
    languageCode: 'ru',
    languageName: 'Русский',
    nativeLanguageName: 'Русский',
    subdomain: 'ru',
    nativeStarHindisName: 'Стар Хиндис',
    description: 'Самая большая многоязычная цифровая медиасистема в Индии.',
    seoTitle: 'Стар Хиндис Русский | Станьте Цифровой Звездой',
    seoDescription: 'Стар Хиндис Русский — платформа для цифровых создателей в Индии. Соединяйтесь, создавайте и зарабатывайте.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisRussian',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 22,
    content: {
      hero: {
        heading: 'Место, где каждый индиец становится Цифровой Звездой',
        subheading: 'Создавайте контент на русском, растите аудиторию и зарабатывайте. Присоединяйтесь к сети Стар Хиндис.',
        ctaWatch: 'Посмотреть вводное видео',
        ctaJoin: 'Присоединиться к Стар Хиндис',
      },
      about: {
        heading: 'О Стар Хиндис Русский',
        body: 'Платформа для русскоязычных создателей, предпринимателей и цифровых энтузиастов в Индии.',
      },
      creator: {
        heading: 'Присоединиться как создатель',
        cta: 'Подать заявку как создатель',
      },
      business: {
        heading: 'Зарегистрировать бизнес',
        cta: 'Регистрация бизнеса',
      },
      join: {
        heading: 'Присоединиться к Стар Хиндис',
        subheading: 'Присоединяйтесь бесплатно на вашем языке и создавайте свою цифровую звезду.',
      },
      footer: {
        networkLabel: 'СЕТЬ СТАР ХИНДИС',
        tagline: 'Станьте Цифровой Звездой на вашем языке.',
      },
    },
  },
  {
    languageCode: 'ja',
    languageName: '日本語',
    nativeLanguageName: '日本語',
    subdomain: 'ja',
    nativeStarHindisName: 'スターヒンディス',
    description: 'インド最大の多言語デジタルメディアおよび収益化エコシステム.',
    seoTitle: 'スターヒンディス日本語 | デジタルスター AWARD',
    seoDescription: 'スターヒンディス日本語 — インドのデジタルクリエイター向けプラットフォーム。つながり、創造し、稼ぎましょう.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisJapanese',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 23,
    content: {
      hero: {
        heading: 'すべてのインド人がデジタルスター AWARD になる場所',
        subheading: '日本語でコンテンツを作成し、オーディエンスを増やし、稼ぎましょう。スターヒンディスネットワークに参加してください.',
        ctaWatch: '紹介ビデオを視聴',
        ctaJoin: 'スターヒンディスに参加',
      },
      about: {
        heading: 'スターヒンディス日本語について',
        body: 'インドで日本語を話すクリエイター、起業家、デジタル愛好家のためのプラットフォーム.',
      },
      creator: {
        heading: 'クリエイターとして参加',
        cta: 'クリエイターとして応募',
      },
      business: {
        heading: 'ビジネスを登録',
        cta: 'ビジネス登録',
      },
      join: {
        heading: 'スターヒンディスに参加',
        subheading: '無料であなたの言語に参加し、あなたのデジタルスター AWARD を構築してください.',
      },
      footer: {
        networkLabel: 'スターヒンディスネットワーク',
        tagline: 'あなたの言語でデジタルスター AWARD になってください.',
      },
    },
  },
  {
    languageCode: 'sa',
    languageName: 'Sanskrit',
    nativeLanguageName: 'संस्कृतम्',
    subdomain: 'sa',
    nativeStarHindisName: 'स्टार हिंदिसः',
    description: 'भारतस्य विशालतमबहुभाषाः डिजिटल मीडिया इकोसिस्टमः.',
    seoTitle: 'स्टार हिंदिसः संस्कृतम् | डिजिटल स्टार AWARD',
    seoDescription: 'स्टार हिंदिसः संस्कृतम् — संस्कृतेषु डिजिटल सृष्टकर्तृणां तावकम्. संयोज्यत, सृजयत, लक्ष्मीमाप्नुयात्.',
    youtubeUrl: 'https://www.youtube.com/@StarHindisSanskrit',
    youtubeChannelId: null,
    introductionVideoId: null,
    facebookUrl: null,
    instagramUrl: null,
    threadsUrl: null,
    whatsappUrl: null,
    socialIdentities: [],
    enabled: true,
    rtl: 'ltr',
    sortOrder: 24,
    content: {
      hero: {
        heading: 'सर्वेषां भारतेयाणां डिजिटल स्टार AWARD भविष्यति',
        subheading: 'संस्कृते कंटेन्टं सृजयत, दर्शकान् वर्धयत, लक्ष्मीमाप्नुयात्. स्टार हिंदिस नेटवर्के सामील भव.',
        ctaWatch: 'परिचय वीडियो द्रष्टव्यताम्',
        ctaJoin: 'स्टार हिंदिस Along सदस्यो भव',
      },
      about: {
        heading: 'स्टार हिंदिसः संस्कृतम् प्रसंगे',
        body: 'संस्कृतभाषिणां सृष्टिकृणां तावकम्. तव भाषायै वृद्धिगताम्.',
      },
      creator: {
        heading: 'सृष्टिकर्ता इति सामील भव',
        cta: 'सृष्टिकर्ता इति अर्जयत',
      },
      business: {
        heading: 'व्यवसायं निबधनयत',
        cta: 'व्यवसायं निबधनयत',
      },
      join: {
        heading: 'स्टार हिंदिस Along सामील भव',
        subheading: 'तव भाषायै मुक्तपणे सामील भव आणि तव डिजिटल स्टार AWARD निबंधयत.',
      },
      footer: {
        networkLabel: 'स्टार हिंदिस नेटवर्कः',
        tagline: 'तव भाषायै डिजिटल स्टार AWARD.',
      },
    },
  },
] as const;

export const LANGUAGE_MAP: Record<string, LanguageConfig> = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.languageCode, lang])
) as Record<string, LanguageConfig>;

export const getLanguageBySubdomain = (subdomain: string): LanguageConfig | undefined => {
  return LANGUAGES.find((l) => l.subdomain === subdomain);
};

export const getMainDomain = () => 'https://www.starhindis.com';
export const getLanguageDomain = (subdomain: string) => `https://${subdomain}.starhindis.com`;

export const RTL_LANGUAGES = LANGUAGES.filter((l) => l.rtl === 'rtl').map((l) => l.languageCode);
export const ENABLED_LANGUAGES = LANGUAGES.filter((l) => l.enabled);
