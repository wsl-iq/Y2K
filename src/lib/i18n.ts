export type Language = 'en' | 'ar';

export type PolicyId =
  | 'privacy'
  | 'terms'
  | 'license'
  | 'contributing'
  | 'conduct';

export const SITE_FULL_NAME = "U Weren't Here I Really Miss You";
export const SOUNDCLOUD_URL =
  'https://soundcloud.com/clairecode/cult-member-u-werent-here-i';
export const SOUNDCLOUD_EMBED_URL = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
  SOUNDCLOUD_URL
)}&color=%236cc9d2&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`;

export const DEVELOPER_LINKS = {
  instagram: 'https://www.instagram.com/g6xs0r/',
  github: 'https://github.com/wsl-iq',
  portfolio: 'https://wsl-iq.github.io/',
} as const;

export interface PresetCopy {
  name: string;
  subtitle: string;
  description: string;
  moodTags: string[];
}

export interface PolicyContent {
  title: string;
  updated: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface TranslationDict {
  langToggleLabel: string;
  langToggleAria: string;
  brand: string;
  nav: {
    aesthetic: string;
    editor: string;
    presets: string;
    feeling: string;
    upload: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    uploadBtn: string;
    openLabBtn: string;
    musicBtn: string;
    musicOpenBtn: string;
    scroll: string;
    localProcessing: string;
  };
  aesthetic: {
    kicker: string;
    heading1: string;
    heading2: string;
    body: string;
    frames: {
      title: string;
      note: string;
    }[];
  };
  editor: {
    kicker: string;
    heading: string;
    subheading: string;
    uploadPhoto: string;
    replacePhoto: string;
    exportBtn: string;
    customEdit: string;
    samplesLabel: string;
    orSampleFrame: string;
    undo: string;
    redo: string;
    compare: string;
    original: string;
    filtered: string;
    resetAll: string;
    music: string;
    fullscreen: string;
    closeFullscreen: string;
    dropTitle: string;
    dropSub: string;
    releaseToLoad: string;
    invalidFileError: string;
    filterIntensity: string;
    presetsHint: string;
    tabs: {
      presets: string;
      color: string;
      vhs: string;
      film: string;
      grade: string;
      crop: string;
    };
    sliders: {
      exposure: string;
      brightness: string;
      contrast: string;
      saturation: string;
      temperature: string;
      tint: string;
      hue: string;
      highlights: string;
      shadows: string;
      gamma: string;
      vhsIntensity: string;
      scanlines: string;
      rgbSplit: string;
      chromaticAberration: string;
      colorBleeding: string;
      digitalNoise: string;
      pixelation: string;
      glitchIntensity: string;
      horizontalDistortion: string;
      filmGrain: string;
      grainSize: string;
      vignette: string;
      fade: string;
      bloom: string;
      glowHaze: string;
      lightLeaks: string;
      lensBlur: string;
      sharpness: string;
      colorBalance: string;
      accentGlowStrength: string;
      fineAngle: string;
      zoom: string;
      horizontalPos: string;
      verticalPos: string;
    };
    labels: {
      dateStamp: string;
      dateStampAria: string;
      shadowColor: string;
      midtoneColor: string;
      highlightColor: string;
      neonAccentColor: string;
      aspectRatio: string;
      originalRatio: string;
      orientation: string;
      flipH: string;
      flipV: string;
      rotateLeft: string;
      rotateRight: string;
      doubleClickReset: string;
      clickReset: string;
    };
    samples: Record<string, { title: string; caption: string }>;
  };
  presetsSection: {
    kicker: string;
    heading: string;
    subheading: string;
    selected: string;
    items: Record<string, PresetCopy>;
  };
  exportModal: {
    title: string;
    renderedLocally: string;
    format: string;
    quality: string;
    outputResolution: string;
    original: string;
    custom: string;
    width: string;
    height: string;
    lockAspect: string;
    unlockAspect: string;
    includeEffects: string;
    includeDateStamp: string;
    includeFrame: string;
    frameCaptionPlaceholder: string;
    cancel: string;
    download: string;
    rendering: string;
    errorFallback: string;
  };
  feeling: {
    kicker: string;
    phrases: { text: string; sub: string }[];
  };
  closing: {
    kicker: string;
    line1: string;
    line2: string;
    body: string;
    cta: string;
  };
  music: {
    title: string;
    subtitle: string;
    tabSoundcloud: string;
    tabLocal: string;
    tabAmbient: string;
    openOnSoundcloud: string;
    localHint: string;
    chooseAudioFile: string;
    tryFolderFile: string;
    folderFileMissing: string;
    playingLocal: string;
    ambientDesc: string;
    ambientPlay: string;
    ambientStop: string;
    close: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    policiesTitle: string;
    socialTitle: string;
    backToTop: string;
    copyright: string;
    developedBy: string;
    links: {
      aesthetic: string;
      editor: string;
      presets: string;
      feeling: string;
      upload: string;
    };
    social: {
      instagram: string;
      github: string;
      portfolio: string;
    };
    policyLabels: Record<PolicyId, string>;
  };
  policies: Record<PolicyId, PolicyContent>;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    langToggleLabel: 'عربي',
    langToggleAria: 'Switch language to Arabic',
    brand: SITE_FULL_NAME,
    nav: {
      aesthetic: 'Aesthetic',
      editor: 'Editor',
      presets: 'Presets',
      feeling: 'Feeling',
      upload: 'Upload Photo',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Late-night visual archive · 2003',
      title: "u weren't here i really miss you.",
      subtitle: 'But the feeling never left.',
      description:
        'Transform any photograph into nostalgic midnight tones, analog grain, dreamy bloom, and worn VHS memories right in your browser.',
      uploadBtn: 'Upload Your Photo',
      openLabBtn: 'Open Photo Lab',
      musicBtn: 'Play music',
      musicOpenBtn: 'Hide player',
      scroll: 'Scroll',
      localProcessing: 'Local processing',
    },
    aesthetic: {
      kicker: '02. The aesthetic',
      heading1: 'Some nights feel like memories.',
      heading2: 'Some memories feel like music.',
      body: 'Built around the quiet visual language of early-2000s digital cameras, late-night drives, empty dancefloors, and dusty VHS tapes. Shadows soften into indigo, highlights bloom gently into cyan, and everyday snapshots gain the weight of an old recording.',
      frames: [
        { title: '3 AM Overpass', note: 'Soft halation · Navy shadows · Motion stillness' },
        { title: 'Suburban Crossing', note: 'Lavender haze · Painted twilight · Dreamy bloom' },
        { title: 'After Hours Floor', note: 'Faded violet · Muted magenta · Analog grain' },
        { title: 'Glowing Corner', note: 'Pale cyan · Wet concrete · CCD snapshot' },
        { title: 'Blue Hour Railing', note: 'Silver reflections · Faded blacks · Calm distance' },
      ],
    },
    editor: {
      kicker: '03. Create your own atmosphere',
      heading: 'Your photograph, inside a late-night memory',
      subheading:
        'Upload any portrait, street shot, or frame from your camera roll. Every color grade, VHS scan, and bloom pass runs locally in your browser with zero uploads.',
      uploadPhoto: 'Upload Photo',
      replacePhoto: 'Replace Photo',
      exportBtn: 'Export',
      customEdit: 'Custom Edit',
      samplesLabel: 'Samples:',
      orSampleFrame: 'Or try a sample frame',
      undo: 'Undo',
      redo: 'Redo',
      compare: 'Compare',
      original: 'Original',
      filtered: 'Filtered',
      resetAll: 'Reset All',
      music: 'Music',
      fullscreen: 'Fullscreen preview',
      closeFullscreen: 'Close fullscreen preview',
      dropTitle: 'Drop a photograph here',
      dropSub: 'JPG, JPEG, PNG, or WebP · Processed locally inside your browser',
      releaseToLoad: 'Release to load photograph',
      invalidFileError: 'Please choose a JPG, JPEG, PNG, or WebP photograph.',
      filterIntensity: 'Filter Intensity',
      presetsHint:
        'Choose a starting atmosphere, then refine every adjustment in the adjacent tabs.',
      tabs: {
        presets: 'Presets',
        color: 'Color',
        vhs: 'VHS',
        film: 'Film',
        grade: 'Grade',
        crop: 'Crop',
      },
      sliders: {
        exposure: 'Exposure',
        brightness: 'Brightness',
        contrast: 'Contrast',
        saturation: 'Saturation',
        temperature: 'Temperature',
        tint: 'Tint',
        hue: 'Hue',
        highlights: 'Highlights',
        shadows: 'Shadows',
        gamma: 'Gamma',
        vhsIntensity: 'VHS Intensity',
        scanlines: 'CRT Scanlines',
        rgbSplit: 'RGB Split',
        chromaticAberration: 'Chromatic Aberration',
        colorBleeding: 'Color Bleeding',
        digitalNoise: 'Digital Noise',
        pixelation: 'Pixelation',
        glitchIntensity: 'Glitch Intensity',
        horizontalDistortion: 'Horizontal Distortion',
        filmGrain: 'Film Grain',
        grainSize: 'Grain Size',
        vignette: 'Vignette',
        fade: 'Fade',
        bloom: 'Bloom',
        glowHaze: 'Glow & Haze',
        lightLeaks: 'Light Leaks',
        lensBlur: 'Lens Blur',
        sharpness: 'Sharpness',
        colorBalance: 'Overall Color Balance',
        accentGlowStrength: 'Accent Glow Strength',
        fineAngle: 'Fine Angle',
        zoom: 'Zoom',
        horizontalPos: 'Horizontal Position',
        verticalPos: 'Vertical Position',
      },
      labels: {
        dateStamp: '2003 Date Stamp',
        dateStampAria: 'Date stamp text',
        shadowColor: 'Shadow Color',
        midtoneColor: 'Midtone Color',
        highlightColor: 'Highlight Color',
        neonAccentColor: 'Neon Accent Color',
        aspectRatio: 'Aspect Ratio',
        originalRatio: 'Original',
        orientation: 'Orientation',
        flipH: 'Flip H',
        flipV: 'Flip V',
        rotateLeft: 'Rotate 90° left',
        rotateRight: 'Rotate 90° right',
        doubleClickReset: 'Double-click to reset',
        clickReset: 'Click to reset value',
      },
      samples: {
        riverside: { title: 'Blue Hour Bridge', caption: 'Balanced twilight portrait with water reflections' },
        street: { title: 'Rainy Crosswalk', caption: 'Midnight city reflections after rain' },
        drive: { title: '3 AM Overpass', caption: 'Empty highway dashboard view at night' },
        anime: { title: 'Last Train Crossing', caption: 'Painterly late-90s suburban dusk' },
        club: { title: 'After Hours Floor', caption: 'Empty venue lit by violet haze' },
        vending: { title: 'Alley Vending Machine', caption: 'Quiet glowing corner after midnight' },
      },
    },
    presetsSection: {
      kicker: '04. Explore the presets',
      heading: 'Seven distinct nights, ready in one click',
      subheading:
        'Every preview below renders live from your active photograph using the exact pixel pipeline. Select any frame to apply it instantly.',
      selected: 'Selected',
      items: {
        'u-werent-here': {
          name: "u weren't here",
          subtitle: 'Signature midnight haze',
          description:
            'Deep indigo shadows, muted violet highlights, delicate cyan accents, soft bloom, and gentle VHS grain.',
          moodTags: ['Midnight tones', 'Analog grain', 'Soft bloom'],
        },
        'late-night-drive': {
          name: 'Late Night Drive',
          subtitle: 'Empty highway after rain',
          description:
            'Cool navy shadows with warm halation around streetlights, cinematic contrast, and gentle motion softness.',
          moodTags: ['Highway glow', 'Blue shadows', 'Soft halation'],
        },
        'digital-cam-2000s': {
          name: '2000s Digital Camera',
          subtitle: 'Early CCD point-and-shoot',
          description:
            'Authentic low-res digital softness, crisp flash contrast, visible chroma noise, faded shadows, and quartz date stamp.',
          moodTags: ['CCD noise', 'Faded color', 'Date stamp'],
        },
        'vhs-memories': {
          name: 'VHS Memories',
          subtitle: 'Worn magnetic tape replay',
          description:
            'Pronounced phosphor scanlines, horizontal color bleed, RGB displacement, tracking wobble, and warm analog fade.',
          moodTags: ['Scanlines', 'RGB split', 'Tape wobble'],
        },
        'dreamy-anime': {
          name: 'Dreamy Anime',
          subtitle: 'Late-90s twilight cel painting',
          description:
            'Pastel lavender highlights, luminous cyan mist, lifted soft shadows, gentle bloom, and nostalgic watercolor fade.',
          moodTags: ['Soft pastel', 'Dreamy bloom', 'Lavender mist'],
        },
        'midnight-club': {
          name: 'Midnight Club',
          subtitle: 'Underground 4 AM strobe haze',
          description:
            'High-contrast crushed shadows, electric cyan and soft magenta dual-tone lighting, bold RGB separation, and textured grit.',
          moodTags: ['Dual neon', 'Deep contrast', 'RGB shift'],
        },
        'lonely-city': {
          name: 'Lonely City',
          subtitle: 'Quiet rain on cold concrete',
          description:
            'Heavy muted atmosphere with desaturated slate, pale teal-green fluorescence, deep shadows, and delicate 35mm grain.',
          moodTags: ['Muted slate', 'Pale teal', 'Heavy mood'],
        },
      },
    },
    exportModal: {
      title: 'Export Photograph',
      renderedLocally: 'Rendered locally',
      format: 'Format',
      quality: 'Image Quality',
      outputResolution: 'Output Resolution',
      original: 'Original',
      custom: 'Custom',
      width: 'Width (px)',
      height: 'Height (px)',
      lockAspect: 'Lock aspect ratio',
      unlockAspect: 'Unlock aspect ratio',
      includeEffects: 'Include visual effects',
      includeDateStamp: 'Include vintage date stamp',
      includeFrame: 'Include aesthetic archival frame',
      frameCaptionPlaceholder: 'Caption below frame',
      cancel: 'Cancel',
      download: 'Download Image',
      rendering: 'Rendering...',
      errorFallback: 'Export failed.',
    },
    feeling: {
      kicker: '05. The feeling',
      phrases: [
        {
          text: 'Lost in the rhythm.',
          sub: 'Low light, warm tape hiss, and the quiet space between tracks.',
        },
        {
          text: 'Somewhere between memories and dreams.',
          sub: 'Colors soften the way familiar streets look through a rainy window at three in the morning.',
        },
        {
          text: 'Nothing but the night, the lights, and the feeling.',
          sub: 'No studio required — just a photograph you already carry and a few quiet seconds.',
        },
      ],
    },
    closing: {
      kicker: '06. Create something personal',
      line1: 'Your memories.',
      line2: 'Your atmosphere.',
      body: 'Every photograph carries a slightly different night. Bring your own frames, adjust every tone by hand, and export full-resolution images without leaving your browser.',
      cta: 'Create Your Aesthetic',
    },
    music: {
      title: 'Soundtrack',
      subtitle: "Cult Member — u weren't here i really miss you",
      tabSoundcloud: 'SoundCloud',
      tabLocal: 'Local Audio',
      tabAmbient: 'Ambient',
      openOnSoundcloud: 'Open on SoundCloud',
      localHint:
        'Load an MP3, WAV, or OGG file from your device, or place track.mp3 in public/audio/.',
      chooseAudioFile: 'Choose Audio File',
      tryFolderFile: 'Play /audio/track.mp3',
      folderFileMissing:
        'No file found at /audio/track.mp3 yet. Place an audio file there or pick one from your device.',
      playingLocal: 'Loaded track:',
      ambientDesc:
        'Subtle browser-synthesized late-night chords and soft tape hiss with zero external downloads.',
      ambientPlay: 'Play Ambient Pad',
      ambientStop: 'Stop Ambient Pad',
      close: 'Close music player',
    },
    footer: {
      tagline:
        'A nostalgic late-night visual lab built for turning everyday photographs into quiet analog memories — entirely inside your browser.',
      navTitle: 'Navigation',
      policiesTitle: 'Policies',
      socialTitle: 'Developer',
      backToTop: 'Back to top',
      copyright: `© ${new Date().getFullYear()} ${SITE_FULL_NAME}. All rights reserved.`,
      developedBy: 'Built by Mohammed Al-Baqer',
      links: {
        aesthetic: 'The Aesthetic',
        editor: 'Photo Editor',
        presets: 'Presets',
        feeling: 'The Feeling',
        upload: 'Upload Photo',
      },
      social: {
        instagram: 'Instagram',
        github: 'GitHub',
        portfolio: 'Developer Website',
      },
      policyLabels: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        license: 'License',
        contributing: 'Contributing Policy',
        conduct: 'Code of Conduct',
      },
    },
    policies: {
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: December 2026',
        sections: [
          {
            heading: '1. Local-Only Image Processing',
            body: 'All photo editing, color grading, VHS filtering, and image exports happen strictly inside your browser using the HTML5 Canvas API. Your photographs are never uploaded to any remote server, cloud storage, or third-party service.',
          },
          {
            heading: '2. Local Preferences',
            body: 'We store only minimal interface preferences (such as your selected Arabic or English language) inside your browser localStorage so your experience stays consistent when you return.',
          },
          {
            heading: '3. External Embeds & Links',
            body: 'When you choose to open the optional SoundCloud player or click external developer links (Instagram, GitHub, or portfolio), those platforms operate under their own privacy policies.',
          },
        ],
      },
      terms: {
        title: 'Terms of Use',
        updated: 'Last updated: December 2026',
        sections: [
          {
            heading: '1. Purpose of the Platform',
            body: 'This website is a creative visual experience and client-side photo filter inspired by nostalgic late-night and lo-fi aesthetics. It does not host or distribute copyrighted music files.',
          },
          {
            heading: '2. User Content Responsibility',
            body: 'You retain full ownership of every photograph you edit and export here. Please ensure you have the rights to use and transform any images or audio files you load into your browser.',
          },
          {
            heading: '3. Availability',
            body: 'The application is provided "as is" without warranties of any kind. Features and presets may evolve over time to improve performance and visual quality.',
          },
        ],
      },
      license: {
        title: 'License',
        updated: 'MIT License · © 2026 wsl-iq',
        sections: [
          {
            heading: 'Software Source License',
            body: 'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the Software without restriction, including the rights to use, copy, modify, merge, publish, and distribute copies subject to keeping this copyright notice.',
          },
          {
            heading: 'Third-Party Trademarks & Music',
            body: 'Musical inspiration references belong solely to their respective artists and rightsholders. External SoundCloud embeds stream directly from SoundCloud under its own terms.',
          },
        ],
      },
      contributing: {
        title: 'Contributing Policy',
        updated: 'Community Guidelines',
        sections: [
          {
            heading: '1. How to Contribute',
            body: 'Suggestions, bug reports, preset ideas, and visual improvements are welcome through the developer GitHub profile (github.com/wsl-iq). Please describe the issue clearly along with browser and device details.',
          },
          {
            heading: '2. Quality & Privacy Standards',
            body: 'All contributions must keep image processing 100% local in the browser, preserve mobile responsiveness, support both Arabic (RTL) and English (LTR) text, and never add invasive tracking.',
          },
        ],
      },
      conduct: {
        title: 'Code of Conduct',
        updated: 'Community Standard',
        sections: [
          {
            heading: '1. Respectful Environment',
            body: 'We are committed to maintaining a welcoming, respectful space for photographers, designers, developers, and listeners regardless of background or experience level.',
          },
          {
            heading: '2. Expected Behavior',
            body: 'Communicate thoughtfully, give constructive feedback, credit creators fairly, and refrain from harassment, spam, or harmful content when sharing feedback or contributions.',
          },
        ],
      },
    },
  },
  ar: {
    langToggleLabel: 'EN',
    langToggleAria: 'التبديل إلى اللغة الإنجليزية',
    brand: SITE_FULL_NAME,
    nav: {
      aesthetic: 'الأسلوب',
      editor: 'المحرر',
      presets: 'الفلاتر',
      feeling: 'الإحساس',
      upload: 'ارفع صورة',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      eyebrow: 'أرشيف بصري لمنتصف الليل · 2003',
      title: "u weren't here i really miss you.",
      subtitle: 'لكن الإحساس لم يغادر أبداً.',
      description:
        'حوّل أي صورة فوتوغرافية إلى ألوان ليلية حالمة، حبيبات فيلم تناظرية، توهج ناعم، وتأثيرات شريط VHS قديم مباشرة داخل متصفحك.',
      uploadBtn: 'ارفع صورتك الآن',
      openLabBtn: 'افتح مختبر الصور',
      musicBtn: 'تشغيل الموسيقى',
      musicOpenBtn: 'إخفاء المشغل',
      scroll: 'مرر للأسفل',
      localProcessing: 'معالجة محلية بالكامل',
    },
    aesthetic: {
      kicker: '02. الأسلوب البصري',
      heading1: 'بعض الليالي تشبه الذكريات.',
      heading2: 'وبعض الذكريات تشبه الموسيقى.',
      body: 'تجربة مستوحاة من لغة كاميرات بداية الألفية، القيادة الليلية الهادئة، الحلبات الفارغة بعد منتصف الليل، وأشرطة الفيديو القديمة. تهدأ الظلال نحو الأزرق الليلي، وتتوهج الأضواء بلطف نحو السماوي، لتكتسب صورك اليومية دفء تسجيل قديم.',
      frames: [
        { title: 'جسر الثالثة فجراً', note: 'توهج ناعم · ظلال كحلية · هدوء الحركة' },
        { title: 'معبر الضاحية', note: 'ضباب بنفسجي · غسق مرسوم · إضاءة حالمة' },
        { title: 'ما بعد السهر', note: 'أرجواني باهت · وردي خافت · حبيبات فيلم' },
        { title: 'الزاوية المضيئة', note: 'سماوي شاحب · إسفلت مبلل · لقطة CCD' },
        { title: 'سور الساعة الزرقاء', note: 'انعكاسات فضية · سواد باهت · مسافة هادئة' },
      ],
    },
    editor: {
      kicker: '03. اصنع أجواءك الخاصة',
      heading: 'صورتك، داخل ذكرى ليلية لا تُنسى',
      subheading:
        'ارفع أي صورة شخصية أو شارع أو لقطة من جهازك. جميع تعديلات الألوان وتأثيرات VHS والتوهج تُعالَج محلياً داخل متصفحك دون رفع أي صورة إلى خادم.',
      uploadPhoto: 'ارفع صورة',
      replacePhoto: 'استبدال الصورة',
      exportBtn: 'تصدير',
      customEdit: 'تعديل مخصص',
      samplesLabel: 'نماذج:',
      orSampleFrame: 'أو جرّب إحدى الصور الجاهزة',
      undo: 'تراجع',
      redo: 'إعادة',
      compare: 'مقارنة',
      original: 'الأصلية',
      filtered: 'المعدّلة',
      resetAll: 'إعادة تعيين الكل',
      music: 'الموسيقى',
      fullscreen: 'معاينة بملء الشاشة',
      closeFullscreen: 'إغلاق المعاينة الكاملة',
      dropTitle: 'أفلت صورتك هنا',
      dropSub: 'JPG أو JPEG أو PNG أو WebP · معالجة محلية داخل متصفحك',
      releaseToLoad: 'أفلت لتحميل الصورة',
      invalidFileError: 'يرجى اختيار صورة بصيغة JPG أو JPEG أو PNG أو WebP.',
      filterIntensity: 'قوة الفلتر',
      presetsHint: 'اختر أجواء البداية المناسبة، ثم خصّص كل تفصيل من التبويبات المجاورة.',
      tabs: {
        presets: 'الفلاتر',
        color: 'الألوان',
        vhs: 'VHS',
        film: 'الفيلم',
        grade: 'التدرج',
        crop: 'القص',
      },
      sliders: {
        exposure: 'التعريض',
        brightness: 'السطوع',
        contrast: 'التباين',
        saturation: 'التشبع',
        temperature: 'الحرارة',
        tint: 'الصبغة',
        hue: 'درجة اللون',
        highlights: 'الإضاءات العالية',
        shadows: 'الظلال',
        gamma: 'غاما',
        vhsIntensity: 'قوة VHS',
        scanlines: 'خطوط CRT',
        rgbSplit: 'فصل RGB',
        chromaticAberration: 'الانحراف اللوني',
        colorBleeding: 'تسرّب الألوان',
        digitalNoise: 'ضجيج رقمي',
        pixelation: 'البكسلة',
        glitchIntensity: 'شدة التشويش',
        horizontalDistortion: 'تشويه أفقي',
        filmGrain: 'حبيبات الفيلم',
        grainSize: 'حجم الحبيبات',
        vignette: 'تظليل الحواف',
        fade: 'البهتان',
        bloom: 'التوهج الضوئي',
        glowHaze: 'الضباب والإشراق',
        lightLeaks: 'تسربات الضوء',
        lensBlur: 'ضبابية العدسة',
        sharpness: 'الحدة',
        colorBalance: 'توازن الألوان العام',
        accentGlowStrength: 'قوة إضاءة النيون',
        fineAngle: 'زاوية دقيقة',
        zoom: 'التكبير',
        horizontalPos: 'الموضع الأفقي',
        verticalPos: 'الموضع العمودي',
      },
      labels: {
        dateStamp: 'ختم تاريخ 2003',
        dateStampAria: 'نص ختم التاريخ',
        shadowColor: 'لون الظلال',
        midtoneColor: 'لون الدرجات المتوسطة',
        highlightColor: 'لون الإضاءات',
        neonAccentColor: 'لون لمسة النيون',
        aspectRatio: 'نسبة الأبعاد',
        originalRatio: 'الأصلية',
        orientation: 'الاتجاه',
        flipH: 'قلب أفقي',
        flipV: 'قلب عمودي',
        rotateLeft: 'تدوير 90° يساراً',
        rotateRight: 'تدوير 90° يميناً',
        doubleClickReset: 'انقر مرتين لإعادة التعيين',
        clickReset: 'انقر لإعادة القيمة',
      },
      samples: {
        riverside: { title: 'جسر الساعة الزرقاء', caption: 'صورة غسق متوازنة مع انعكاس الماء' },
        street: { title: 'معبر المطر', caption: 'انعكاسات المدينة ليلاً بعد المطر' },
        drive: { title: 'جسر الثالثة فجراً', caption: 'إطلالة طريق سريع فارغ من داخل السيارة' },
        anime: { title: 'آخر عبور قطار', caption: 'غسق هادئ بأسلوب الأنمي الكلاسيكي' },
        club: { title: 'ساحة ما بعد السهر', caption: 'مكان فارغ تضيئه هالة بنفسجية ناعمة' },
        vending: { title: 'آلة البيع في الزقاق', caption: 'زاوية هادئة مضيئة بعد منتصف الليل' },
      },
    },
    presetsSection: {
      kicker: '04. استكشف الفلاتر الجاهزة',
      heading: 'سبع ليالٍ مختلفة، بضغطة واحدة',
      subheading:
        'تُعرَض كل معاينة أدناه مباشرة على صورتك النشطة باستخدام نفس محرك المعالجة الفعلي. اضغط على أي قالب لتطبيقه فوراً.',
      selected: 'مفعّل',
      items: {
        'u-werent-here': {
          name: "u weren't here",
          subtitle: 'الهالة الليلية المميزة',
          description:
            'ظلال كحلية عميقة، إضاءات بنفسجية هادئة، لمسات سماوية ناعمة، توهج خفيف، وحبيبات VHS رقيقة.',
          moodTags: ['أجواء ليلية', 'حبيبات تناظرية', 'توهج ناعم'],
        },
        'late-night-drive': {
          name: 'قيادة منتصف الليل',
          subtitle: 'طريق سريع فارغ بعد المطر',
          description:
            'ظلال زرقاء باردة مع هالة دافئة حول أعمدة الإنارة، تباين سينمائي، ونعومة حركة خفيفة.',
          moodTags: ['وهج الطريق', 'ظلال زرقاء', 'هالة ناعمة'],
        },
        'digital-cam-2000s': {
          name: 'كاميرا الألفية الرقمية',
          subtitle: 'لقطات CCD البسيطة',
          description:
            'نعومة رقمية أصلية منخفضة الدقة، تباين فلاش واضح، ضجيج لوني، ألوان باهتة، وختم تاريخ كلاسيكي.',
          moodTags: ['ضجيج CCD', 'ألوان باهتة', 'ختم تاريخ'],
        },
        'vhs-memories': {
          name: 'ذكريات VHS',
          subtitle: 'إعادة تشغيل شريط قديم',
          description:
            'خطوط فوسفورية واضحة، تسرّب ألوان أفقي، انزياح RGB، اهتزاز شريط، وبهتان دافئ.',
          moodTags: ['خطوط CRT', 'انزياح RGB', 'اهتزاز الشريط'],
        },
        'dreamy-anime': {
          name: 'أنمي حالم',
          subtitle: 'خلفيات نهاية التسعينات',
          description:
            'إضاءات لافندر ناعمة، ضباب سماوي مشرق، ظلال مرفوعة، توهج رقيق، وبهتان مائي حالم.',
          moodTags: ['ألوان باستيل', 'توهج حالم', 'ضباب بنفسجي'],
        },
        'midnight-club': {
          name: 'سهرة منتصف الليل',
          subtitle: 'إضاءة تحت الأرض الرابعة فجراً',
          description:
            'تباين عالٍ وظلال عميقة، إضاءة سماوية وماجنتا مزدوجة، فصل ألوان RGB واضح، وملمس رقمي قوي.',
          moodTags: ['نيون مزدوج', 'تباين عميق', 'انزياح RGB'],
        },
        'lonely-city': {
          name: 'المدينة الهادئة',
          subtitle: 'مطر خفيف على الإسمنت البارد',
          description:
            'أجواء ثقيلة وهادئة بألوان رمادية منزوعة التشبع، لمسة خضراء مائلة للأزرق، وحبيبات 35mm ناعمة.',
          moodTags: ['رمادي هادئ', 'فيروزي شاحب', 'مزاج عميق'],
        },
      },
    },
    exportModal: {
      title: 'تصدير الصورة',
      renderedLocally: 'تُصَدَّر محلياً',
      format: 'الصيغة',
      quality: 'جودة الصورة',
      outputResolution: 'دقة الإخراج',
      original: 'الأصلية',
      custom: 'مخصصة',
      width: 'العرض (بكسل)',
      height: 'الارتفاع (بكسل)',
      lockAspect: 'قفل نسبة الأبعاد',
      unlockAspect: 'فتح نسبة الأبعاد',
      includeEffects: 'تضمين التأثيرات البصرية',
      includeDateStamp: 'تضمين ختم التاريخ الكلاسيكي',
      includeFrame: 'تضمين إطار أرشيفي جمالي',
      frameCaptionPlaceholder: 'النص أسفل الإطار',
      cancel: 'إلغاء',
      download: 'تنزيل الصورة',
      rendering: 'جارٍ التجهيز...',
      errorFallback: 'تعذر تصدير الصورة.',
    },
    feeling: {
      kicker: '05. الإحساس',
      phrases: [
        {
          text: 'ضائع في الإيقاع.',
          sub: 'إضاءة خافتة، همس الشريط القديم، والمساحة الهادئة بين المقاطع.',
        },
        {
          text: 'في مكان ما بين الذكريات والأحلام.',
          sub: 'تلين الألوان تماماً كما تبدو الشوارع المألوفة خلف نافذة ممطرة في الثالثة فجراً.',
        },
        {
          text: 'لا شيء سوى الليل والأضواء والإحساس.',
          sub: 'لا حاجة لبرامج معقدة — فقط صورة تحتفظ بها وبضع لحظات هادئة.',
        },
      ],
    },
    closing: {
      kicker: '06. اصنع لمستك الشخصية',
      line1: 'ذكرياتك.',
      line2: 'وأجواؤك الخاصة.',
      body: 'لكل صورة ليلتها المختلفة. أحضر صورك، عدّل كل درجة لونية بيدك، وصدّر النتيجة بدقة عالية دون مغادرة متصفحك.',
      cta: 'اصنع أسلوبك الآن',
    },
    music: {
      title: 'الموسيقى',
      subtitle: "Cult Member — u weren't here i really miss you",
      tabSoundcloud: 'SoundCloud',
      tabLocal: 'ملف صوتي',
      tabAmbient: 'أجواء هادئة',
      openOnSoundcloud: 'فتح في SoundCloud',
      localHint:
        'اختر ملف MP3 أو WAV أو OGG من جهازك، أو ضع الملف باسم track.mp3 داخل مجلد public/audio/.',
      chooseAudioFile: 'اختيار ملف صوتي',
      tryFolderFile: 'تشغيل /audio/track.mp3',
      folderFileMissing:
        'لم يتم العثور على ملف في /audio/track.mp3 حالياً. يمكنك وضعه في المجلد أو اختيار ملف من جهازك.',
      playingLocal: 'الملف المحمّل:',
      ambientDesc:
        'مؤثر أجواء ليلية هادئة وهمس شريط يُولَّد مباشرة في المتصفح دون تحميل خارجي.',
      ambientPlay: 'تشغيل الأجواء الهادئة',
      ambientStop: 'إيقاف الأجواء الهادئة',
      close: 'إغلاق مشغل الموسيقى',
    },
    footer: {
      tagline:
        'مختبر بصري ليلي حالم يحوّل الصور اليومية إلى ذكريات تناظرية هادئة — بالكامل داخل متصفحك.',
      navTitle: 'التوجيه',
      policiesTitle: 'السياسات',
      socialTitle: 'المطور',
      backToTop: 'العودة للأعلى',
      copyright: `© ${new Date().getFullYear()} ${SITE_FULL_NAME}. جميع الحقوق محفوظة.`,
      developedBy: 'تطوير محمد الباقر',
      links: {
        aesthetic: 'الأسلوب البصري',
        editor: 'محرر الصور',
        presets: 'الفلاتر الجاهزة',
        feeling: 'الإحساس',
        upload: 'ارفع صورة',
      },
      social: {
        instagram: 'إنستغرام',
        github: 'جيت هب',
        portfolio: 'موقع المطور',
      },
      policyLabels: {
        privacy: 'سياسة الخصوصية',
        terms: 'سياسة الاستخدام',
        license: 'الترخيص',
        contributing: 'سياسة المساهمة',
        conduct: 'قواعد السلوك',
      },
    },
    policies: {
      privacy: {
        title: 'سياسة الخصوصية',
        updated: 'آخر تحديث: ديسمبر 2026',
        sections: [
          {
            heading: '1. المعالجة المحلية للصور',
            body: 'جميع عمليات تعديل الصور، تدرجات الألوان، تأثيرات VHS، والتصدير تتم بالكامل داخل متصفحك باستخدام تقنية HTML5 Canvas. لا يتم رفع صورك إطلاقاً إلى أي خادم خارجي أو تخزين سحابي.',
          },
          {
            heading: '2. التفضيلات المحلية',
            body: 'يتم حفظ تفضيلات الواجهة البسيطة فقط (مثل اختيار اللغة العربية أو الإنجليزية) داخل ذاكرة المتصفح المحلية localStorage لضمان تجربة مريحة عند عودتك.',
          },
          {
            heading: '3. الروابط والتضمينات الخارجية',
            body: 'عند اختيار تشغيل مشغل SoundCloud الاختياري أو زيارة حسابات المطور الخارجية (Instagram أو GitHub أو الموقع الشخصي)، تخضع تلك المنصات لسياسات الخصوصية الخاصة بها.',
          },
        ],
      },
      terms: {
        title: 'سياسة الاستخدام',
        updated: 'آخر تحديث: ديسمبر 2026',
        sections: [
          {
            heading: '1. غرض المنصة',
            body: 'هذا الموقع عبارة عن تجربة بصرية إبداعية ومحرر صور يعمل في المتصفح مستوحى من الأجواء الليلية الكلاسيكية، ولا يستضيف أو يوزّع ملفات موسيقية محمية بحقوق النشر.',
          },
          {
            heading: '2. مسؤولية المحتوى',
            body: 'تحتفظ بملكية جميع الصور التي تقوم بتحريرها وتصديرها بالكامل. يرجى التأكد من امتلاكك حق استخدام أي صور أو ملفات صوتية تقوم بتحميلها من جهازك.',
          },
          {
            heading: '3. إتاحة الخدمة',
            body: 'يُقدَّم التطبيق كما هو دون أي ضمانات صريحة أو ضمنية، وقد تتطور الفلاتر والميزات باستمرار لتحسين الأداء والجودة.',
          },
        ],
      },
      license: {
        title: 'الترخيص',
        updated: 'رخصة MIT · © 2026 wsl-iq',
        sections: [
          {
            heading: 'ترخيص الشفرة المصدرية',
            body: 'يُمنح الإذن مجاناً لأي شخص يحصل على نسخة من هذا البرنامج والملفات المرتبطة به للتعامل معه بحرية، بما في ذلك حقوق الاستخدام والنسخ والتعديل والدمج والنشر والتوزيع، مع الاحتفاظ بإشعار حقوق النشر هذا.',
          },
          {
            heading: 'العلامات التجارية والموسيقى',
            body: 'تعود حقوق العمل الموسيقي المستلهم منه إلى أصحابها والفنانين المعنيين. يتم بث تضمين SoundCloud مباشرة من منصة SoundCloud وفق شروطها.',
          },
        ],
      },
      contributing: {
        title: 'سياسة المساهمة',
        updated: 'إرشادات المجتمع',
        sections: [
          {
            heading: '1. كيفية المساهمة',
            body: 'نرحب بالاقتراحات، الإبلاغ عن الأخطاء، أفكار الفلاتر الجديدة، والتحسينات البصرية عبر حساب المطور على GitHub (github.com/wsl-iq). يرجى وصف المشكلة بوضوح مع ذكر نوع المتصفح والجهاز.',
          },
          {
            heading: '2. معايير الجودة والخصوصية',
            body: 'يجب أن تحافظ جميع المساهمات على معالجة الصور محلياً بنسبة 100%، ودعم جميع مقاسات الهواتف، ودعم اللغتين العربية (RTL) والإنجليزية (LTR)، وعدم إضافة أي أدوات تتبع.',
          },
        ],
      },
      conduct: {
        title: 'قواعد السلوك',
        updated: 'ميثاق المجتمع',
        sections: [
          {
            heading: '1. بيئة محترمة للجميع',
            body: 'نلتزم بالحفاظ على بيئة ودودة ومحترمة لجميع المصورين والمصممين والمطورين والمستمعين بغض النظر عن خلفياتهم أو مستوى خبرتهم.',
          },
          {
            heading: '2. السلوك المتوقع',
            body: 'يرجى التواصل باحترام وتقديم ملاحظات بنّاءة وحفظ حقوق المبدعين، والامتناع عن أي إساءة أو محتوى ضار عند مشاركة الآراء أو المساهمات.',
          },
        ],
      },
    },
  },
};
