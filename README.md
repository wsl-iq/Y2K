# Y2K — u weren't here i really miss you

> **Transform any photograph into a nostalgic late-night memory — directly in your browser.**  
> **حوّل أي صورة إلى ذكرى ليلية حالمة — مباشرةً داخل متصفحك.**

**Languages / اللغات:** [English Documentation](#english-documentation) · [التوثيق العربي](#التوثيق-العربي)

---

# English Documentation

## What Is This Website?

**Y2K — u weren't here i really miss you** is an interactive, cinematic web experience and browser-based photo editor inspired by early-2000s digital culture, lo-fi house visuals, late-night urban photography, worn VHS recordings, CRT displays, and dreamy 1990s/2000s anime twilight backgrounds.

Instead of hosting or redistributing copyrighted music, this project translates the nostalgic late-night mood into a **visual darkroom** and scrolling editorial experience. Visitors can upload any photograph from their phone or computer, apply finely tuned analog and retro-digital presets, customize every pixel-level parameter in real time, compare before and after interactively, and export full-resolution artwork with **zero accounts, zero server uploads, and complete privacy**.

---

## How Does It Work?

Every transformation happens **100% locally inside your browser** using the HTML5 **Canvas API**.

1. **Upload or Choose a Sample**: Drag and drop any JPG, JPEG, PNG, or WebP photograph into the editing studio (or pick one of the six curated nighttime sample frames).
2. **Non-Destructive Processing**: Your original photograph stays untouched in memory. All adjustments (color grading, VHS effects, bloom, cropping, rotation, and date stamps) are recomputed non-destructively from the source image.
3. **Pixel-Level Pipeline**: Rather than relying solely on CSS filters, the editor runs a dedicated rendering pipeline (`src/lib/imageProcessing.ts`) performing:
   - Geometric composition (aspect ratio crop, 90° and fine rotation, horizontal/vertical flip, zoom, and pan).
   - CCD pixelation down/up-sampling and optional soft lens blur.
   - Gamma LUT mapping, exposure, brightness, contrast, temperature, tint, hue rotation matrix, shadows/highlights recovery, and saturation.
   - 3-way color grading (Shadows, Midtones, Highlights) plus selective upper-midtone Neon Accent tinting.
   - Unsharp mask convolution sharpening.
   - Real horizontal RGB split, radial chromatic aberration, analog chroma bleeding, sinusoidal horizontal distortion, and scan-band glitch jitter.
   - Deterministic luminance film grain (with adjustable grain size), digital chroma noise, subtle VHS tracking static, and interlaced CRT scanlines.
   - Thresholded bright-pass optical bloom, atmospheric glow/haze, corner light leaks, and smooth elliptical vignetting.
   - Optional 2003 quartz LED date stamp and archival matte border frame.
4. **Compare Before & After**: Drag the vertical split divider across the photograph (works with mouse and touch) or toggle full original view instantly.
5. **Undo / Redo History**: Every committed adjustment and preset change is tracked inside a history stack (`Ctrl/Cmd + Z` to undo, `Ctrl/Cmd + Shift + Z` to redo).
6. **Export at Full Quality**: Render and download your final photograph directly as **PNG**, **JPEG**, or **WebP** with adjustable quality, original or custom dimensions (with locked aspect ratio), optional effects toggle, date stamp toggle, and archival frame caption.

---

## Included Features

### 1. Seven Signature Presets (Live-Rendered Previews)

Every preset card renders live using your currently loaded photograph:

| # | Preset | Aesthetic Direction |
|---|--------|---------------------|
| 01 | **u weren't here** | Signature deep indigo shadows, muted violet midtones, delicate cyan highlights, soft bloom, analog grain, and gentle VHS haze. |
| 02 | **Late Night Drive** | Empty 3 AM overpass atmosphere with cool navy shadows, warm streetlight halation, soft motion blur, and cinematic contrast. |
| 03 | **2000s Digital Camera** | Early CCD point-and-shoot look with subtle pixel softness, flash-inspired contrast, chroma noise, faded shadows, and quartz date stamp. |
| 04 | **VHS Memories** | Worn magnetic tape replay featuring pronounced CRT scanlines, horizontal color bleeding, RGB shift, tracking wobble, and analog fade. |
| 05 | **Dreamy Anime** | Nostalgic late-90s suburban dusk palette with lifted shadows, soft lavender highlights, luminous cyan mist, and generous watercolor bloom. |
| 06 | **Midnight Club** | High-contrast 4 AM underground floor mood with crushed shadows, dual cyan/magenta lighting, stronger RGB separation, and textured grit. |
| 07 | **Lonely City** | Quiet rain on cold concrete with desaturated slate tones, pale teal-green fluorescence, deep vignette, and fine 35mm film grain. |

### 2. Advanced Manual Controls (6 Organized Tabs)

- **Presets**: Quick preset switcher + master **Filter Intensity** slider (0–100%) + sample photo gallery.
- **Color**: Exposure, Brightness, Contrast, Saturation, Temperature, Tint, Hue, Highlights, Shadows, Gamma.
- **VHS**: VHS Intensity, CRT Scanlines, RGB Split, Chromatic Aberration, Color Bleeding, Digital Noise, Pixelation, Glitch Intensity, Horizontal Distortion.
- **Film**: Film Grain, Grain Size, Vignette, Fade, Bloom, Glow & Haze, Light Leaks, Lens Blur, Sharpness, and customizable **2003 Date Stamp**.
- **Grade**: Overall Color Balance, Shadow Color, Midtone Color, Highlight Color, Neon Accent Color (with quick swatches), and Accent Glow Strength.
- **Crop**: Aspect Ratios (`Original`, `1:1`, `4:3`, `3:4`, `16:9`, `9:16`), Rotate `-90° / +90°`, Fine Angle (`-15°` to `+15°`), Flip Horizontal/Vertical, Zoom, Horizontal & Vertical Position.

### 3. Cinematic Scrolling Experience

Powered by **GSAP** and **ScrollTrigger** (while respecting `prefers-reduced-motion`):

- **Section 01 — Enter the Atmosphere**: Full-screen midnight city hero with subtle CRT scanlines, animated film grain, scroll parallax, and music drawer toggle.
- **Section 02 — The Aesthetic**: Editorial narrative paired with a horizontal scroll-linked photography gallery.
- **Section 03 — Create Your Own Atmosphere**: Full interactive darkroom photo editor with drag-and-drop, split compare, fullscreen lightbox, and export modal.
- **Section 04 — Explore the Presets**: Asymmetric live-rendered gallery where clicking any card applies that preset directly to your photo.
- **Section 05 — The Feeling**: Parallax atmospheric sequence with blur-to-focus scroll phrases.
- **Section 06 — Create Something Personal**: Final call to action and complete footer with navigation, policies, copyrights, and developer social links.

### 4. Full Bilingual Support (Arabic & English)

- Instant **AR / EN** language switch button in the navigation bar.
- Full Arabic interface using the **Cairo** Google Font with proper **RTL** layout and strictly non-italic Arabic typography.
- Full English interface with **Cormorant Garamond** (editorial display), **Plus Jakarta Sans** (clean UI), and **IBM Plex Mono** (tabular numerals).
- Language preference is persisted locally in `localStorage`.

### 5. Optional Soundtrack & Music Player

Click the **Music** button in the hero or editor toolbar to open a compact player supporting three options:

1. **SoundCloud**: Streams directly from the referenced track on [SoundCloud](https://soundcloud.com/clairecode/cult-member-u-werent-here-i) via the official embed player.
2. **Local Audio File**: Pick any MP3/WAV/OGG file from your own device, or place a file at `public/audio/track.mp3` and load it inside the player.
3. **Ambient Pad**: Built-in Web Audio API synthesizer generating soft detuned late-night chords and gentle tape hiss with zero external downloads.

> No copyrighted audio files are hosted inside this repository.

### 6. Responsive Design & Privacy

- Carefully tailored for phones, tablets, laptops, and large desktop displays.
- Zero mandatory registration, zero analytics trackers, zero server-side photo storage.
- Built-in accessible modals for **Privacy Policy**, **Terms of Use**, **License (MIT)**, **Contributing Policy**, and **Code of Conduct**.

---

## Project Structure

```text
Y2K/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages automated CI/CD workflow
├── public/
│   └── audio/
│       └── README.txt              # Optional local track.mp3 instructions
├── src/
│   ├── assets/
│   │   └── images/                 # Curated midnight photography & sample frames
│   ├── components/
│   │   ├── AestheticSection.tsx    # Section 02 horizontal gallery
│   │   ├── ClosingSection.tsx      # Section 06 CTA & full footer (links, policies, socials)
│   │   ├── ComparisonViewport.tsx  # Dual-canvas before/after drag slider & fullscreen view
│   │   ├── CustomSlider.tsx        # Precision studio slider with tabular readouts
│   │   ├── EditorSection.tsx       # Section 03 main editing workspace & inspector tabs
│   │   ├── ExportModal.tsx         # Local PNG/JPEG/WebP export dialog
│   │   ├── FeelingSection.tsx      # Section 05 parallax phrases
│   │   ├── HeroSection.tsx         # Section 01 full-screen cinematic hero
│   │   ├── MusicPlayerDrawer.tsx   # SoundCloud / local audio / ambient pad drawer
│   │   ├── Navbar.tsx              # Responsive 3-zone header with AR/EN toggle
│   │   ├── PolicyModal.tsx         # Bilingual legal policies modal
│   │   ├── PresetGallerySection.tsx# Section 04 live-rendered preset grid
│   │   └── PresetThumb.tsx         # Live canvas preset thumbnail renderer
│   ├── lib/
│   │   ├── ambientAudio.ts         # Web Audio API ambient pad & tape hiss generator
│   │   ├── export.ts               # Browser-side encoding & download helper
│   │   ├── i18n.ts                 # Complete English & Arabic dictionary + legal texts
│   │   ├── imageProcessing.ts      # Pixel-level Canvas image-processing engine
│   │   ├── presets.ts              # 7 preset definitions & sample image catalog
│   │   └── types.ts                # Shared TypeScript interfaces
│   ├── App.tsx                     # Root state, undo/redo history, GSAP ScrollTrigger
│   ├── index.css                   # Tailwind v4 theme, Cairo Arabic rules, CRT/grain styles
│   └── main.tsx                    # React entry point
├── index.html                      # Metadata & Google Fonts (Cairo, Cormorant, Plus Jakarta, IBM Plex Mono)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **HTML5 Canvas API** (custom pixel-level processing pipeline)
- **GSAP** + **ScrollTrigger** (scroll-linked animations)
- **Lucide Icons** (consistent thin-stroke UI icons)
- **Web Audio API** (optional ambient synthesizer)

---

## Getting Started Locally

```bash
# 1. Clone the repository
git clone https://github.com/wsl-iq/Y2K.git
cd Y2K

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Type-check and build for production
npm run lint
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`, which automatically builds and deploys the site whenever you push to the `main` branch (or trigger it manually via `workflow_dispatch`).

1. Push the project to your GitHub repository (`Y2K`).
2. Open **Settings → Pages** inside your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the workflow under the **Actions** tab to finish and open your live URL.

---

## Contributing & Code of Conduct

Contributions, preset ideas, bug reports, and UI refinements are welcome via GitHub.

- Keep all image processing **100% client-side** (no remote uploads or tracking).
- Preserve full **Arabic (RTL, Cairo, non-italic)** and **English (LTR)** support.
- Maintain responsive layouts across mobile, tablet, and desktop.
- Treat everyone respectfully and share constructive feedback.

---

## License

Released under the **MIT License** — © 2026 **wsl-iq**.  
External music references and SoundCloud embeds belong solely to their respective artists and rightsholders.

---

## Developer

- **Instagram**: [@g6xs0r](https://www.instagram.com/g6xs0r/)
- **GitHub**: [github.com/wsl-iq](https://github.com/wsl-iq)
- **Website**: [wsl-iq.github.io](https://wsl-iq.github.io/)

---
---

# التوثيق العربي

<div dir="rtl">

## ما هو هذا الموقع؟

**Y2K — u weren't here i really miss you** هو موقع ويب سينمائي تفاعلي ومحرر صور يعمل بالكامل داخل المتصفح، مستوحى من ثقافة بداية الألفية (**Y2K**)، وجماليات **Lo-Fi House**، والتصوير الليلي للمدن، وشرائط **VHS** وشاشات **CRT** القديمة، وخلفيات الأنمي الحالمة من نهاية التسعينات وبداية الألفينات.

بدلاً من استضافة ملفات موسيقية محمية بحقوق النشر، يترجم الموقع ذلك الإحساس الليلي الحالم إلى **تجربة بصرية متكاملة وغرفة تعديل صور احترافية**. يمكن لأي زائر رفع صورته من الهاتف أو الحاسوب، تطبيق أحد الفلاتر الجاهزة فوراً، تعديل كل تفصيل لوني وبصري بشكل حي، مقارنة الصورة قبل وبعد التعديل، ثم تصديرها بدقة عالية **دون حساب، ودون رفع أي صورة إلى خادم خارجي، وبخصوصية كاملة.**

---

## كيف يعمل الموقع؟

تتم جميع عمليات المعالجة والتعديل **محلياً بنسبة 100% داخل متصفحك** عبر تقنية **HTML5 Canvas API**:

1. **رفع صورة أو اختيار نموذج جاهز**: اسحب وأفلت أي صورة بصيغة `JPG` أو `JPEG` أو `PNG` أو `WebP` داخل مساحة التحرير، أو جرّب إحدى الصور الليلية الست المرفقة.
2. **تعديل غير هدّام (Non-Destructive)**: تبقى صورتك الأصلية محفوظة كما هي في الذاكرة، وتُطبَّق جميع التأثيرات (الألوان، VHS، التوهج، القص، التدوير، وختم التاريخ) دون إتلاف الأصل.
3. **محرك معالجة على مستوى البكسل**: لا يعتمد المحرر على فلاتر CSS البسيطة فقط، بل يستخدم خط معالجة حقيقي في ملف `src/lib/imageProcessing.ts` يشمل:
   - التكوين الهندسي (قص نسب الأبعاد، التدوير بزاوية 90° أو زاوية دقيقة، القلب الأفقي والعمودي، التكبير وتحريك الموضع).
   - بكسلة كاميرات CCD القديمة وضبابية العدسة الناعمة.
   - منحنى غاما (LUT)، التعريض، السطوع، التباين، الحرارة، الصبغة، مصفوفة تدوير درجة اللون (Hue)، موازنة الظلال والإضاءات العالية، والتشبع.
   - التدرج اللوني الثلاثي (الظلال / الدرجات المتوسطة / الإضاءات) بالإضافة إلى لمسة لون النيون الانتقائية.
   - زيادة الحدة عبر مرشح التفاف رقمي (Unsharp Mask).
   - فصل قنوات الألوان **RGB Split**، الانحراف اللوني على الأطراف، تسرّب الألوان الأفقي، التشويه الموجي الأفقي، وخطوط التشويش العشوائية (Glitch).
   - حبيبات فيلم عضوية قابلة لتعديل الحجم، ضجيج رقمي لوني، خطوط تتبع شريط VHS، وخطوط شاشات CRT المتداخلة.
   - توهج بصري ضوئي (Bloom)، ضباب وإشراق ناعم (Glow & Haze)، تسربات ضوئية من الحواف، وتظليل حواف بيضاوي (Vignette).
   - ختم تاريخ كاميرا 2003 الكلاسيكي وإطار أرشيفي اختياري عند التصدير.
4. **مقارنة قبل وبعد التعديل**: اسحب الفاصل العمودي فوق الصورة بالسهم أو باللمس لمقارنة الصورة الأصلية بالمعدّلة لحظياً، أو اضغط زر **الأصلية** لعرض الأصل بالكامل.
5. **سجل التراجع والإعادة (Undo / Redo)**: يمكنك التراجع وإعادة الخطوات عبر أزرار الشريط العلوي أو اختصارات لوحة المفاتيح (`Ctrl/Cmd + Z` و `Ctrl/Cmd + Shift + Z`).
6. **تصدير فعلي للنتيجة**: تنزيل الصورة المعالجة مباشرةً بصيغ **PNG** أو **JPEG** أو **WebP** مع التحكم بالجودة، الدقة الأصلية أو المخصصة (مع قفل نسبة الأبعاد)، خيار تضمين التأثيرات، خيار ختم التاريخ، وخيار الإطار الأرشيفي.

---

## المميزات والأقسام

### 1. سبعة فلاتر جاهزة بمعاينة حيّة

تُعرَض معاينة كل فلتر مباشرةً على صورتك النشطة باستخدام نفس محرك المعالجة:

| # | اسم الفلتر | الطابع البصري |
|---|------------|---------------|
| 01 | **u weren't here** | الهالة الليلية المميزة: ظلال كحلية عميقة، درجات بنفسجية هادئة، إضاءة سماوية ناعمة، حبيبات فيلم، وتأثير VHS خفيف. |
| 02 | **قيادة منتصف الليل** | طريق سريع فارغ الساعة الثالثة فجراً: ظلال زرقاء باردة، توهج أعمدة الإنارة، ونعومة حركة سينمائية. |
| 03 | **كاميرا الألفية الرقمية** | مظهر كاميرات CCD البسيطة مع نعومة رقمية، تباين فلاش واضح، ضجيج لوني، ألوان باهتة، وختم تاريخ 2003. |
| 04 | **ذكريات VHS** | إعادة تشغيل شريط قديم مع خطوط CRT واضحة، تسرّب ألوان أفقي، انزياح RGB، واهتزاز الشريط. |
| 05 | **أنمي حالم** | أجواء غسق الضواحي الكلاسيكية: ظلال مرفوعة، إضاءات لافندر ناعمة، ضباب سماوي، وتوهج رقيق. |
| 06 | **سهرة منتصف الليل** | تباين عالٍ وظلال عميقة مع إضاءة سماوية وماجنتا مزدوجة وفصل RGB قوي وملمس رقمي. |
| 07 | **المدينة الهادئة** | مطر خفيف على الإسمنت البارد مع ألوان رمادية منزوعة التشبع، لمسة فيروزية شاحبة، وحبيبات 35mm. |

### 2. أدوات تحكم يدوية متقدمة (6 تبويبات منظمة)

- **الفلاتر**: اختيار القالب الجاهز، شريط **قوة الفلتر** العام (0–100%)، ومعرض الصور التجريبية.
- **الألوان**: التعريض، السطوع، التباين، التشبع، الحرارة، الصبغة، درجة اللون، الإضاءات العالية، الظلال، وغاما.
- **VHS**: قوة VHS، خطوط CRT، فصل RGB، الانحراف اللوني، تسرّب الألوان، الضجيج الرقمي، البكسلة، شدة التشويش، والتشويه الأفقي.
- **الفيلم**: حبيبات الفيلم، حجم الحبيبات، تظليل الحواف، البهتان، التوهج الضوئي، الضباب والإشراق، تسربات الضوء، ضبابية العدسة، الحدة، وختم تاريخ 2003 القابل للتعديل.
- **التدرج**: توازن الألوان العام، لون الظلال، لون الدرجات المتوسطة، لون الإضاءات، لون لمسة النيون (مع ألوان سريعة)، وقوة إضاءة النيون.
- **القص**: نسب الأبعاد (`الأصلية`، `1:1`، `4:3`، `3:4`، `16:9`، `9:16`)، التدوير `±90°`، زاوية التدوير الدقيقة، القلب الأفقي والعمودي، التكبير، وتحريك الموضع أفقياً وعمودياً.

### 3. تجربة تصفح سينمائية بالتحريك

تم بناؤها باستخدام **GSAP** و **ScrollTrigger** مع احترام إعدادات تقليل الحركة (`prefers-reduced-motion`):

- **القسم 01 — الواجهة الرئيسية**: مشهد ليلي بملء الشاشة مع خطوط CRT خفيفة، حبيبات فيلم متحركة، حركة Parallax عند التمرير، وزر مشغل الموسيقى.
- **القسم 02 — الأسلوب البصري**: عرض الفلسفة البصرية مع شريط صور أفقي يتحرك بسلاسة أثناء التمرير.
- **القسم 03 — اصنع أجواءك الخاصة**: محرر الصور الكامل مع السحب والإفلات، شريط المقارنة، المعاينة بملء الشاشة، ونافذة التصدير.
- **القسم 04 — استكشف الفلاتر الجاهزة**: معرض تفاعلي يعرض القوالب السبعة مباشرةً على صورتك؛ الضغط على أي قالب يطبّقه فوراً.
- **القسم 05 — الإحساس**: عبارات سينمائية تنتقل من الضبابية إلى الوضوح أثناء التمرير فوق خلفية ليلية.
- **القسم 06 — اصنع لمستك الشخصية**: دعوة ختامية وتذييل متكامل يضم الحقوق، روابط التوجيه، السياسات الخمس، وروابط التواصل الاجتماعي للمطور مع الأيقونات.

### 4. دعم كامل للغتين العربية والإنجليزية

- زر تبديل فوري بين **العربية** و**الإنجليزية** في الشريط العلوي.
- واجهة عربية كاملة بخط **Cairo** واتجاه **RTL** مع منع أي خط مائل في اللغة العربية.
- واجهة إنجليزية كاملة بخطوط **Cormorant Garamond** و**Plus Jakarta Sans** و**IBM Plex Mono**.
- تُحفَظ لغة المستخدم تلقائياً داخل `localStorage`.

### 5. الموسيقى والأجواء الصوتية الاختيارية

عند الضغط على زر **الموسيقى** يظهر مشغل صغير يدعم ثلاثة خيارات:

1. **SoundCloud**: بث مباشر من المقطع عبر مشغل [SoundCloud](https://soundcloud.com/clairecode/cult-member-u-werent-here-i) الرسمي.
2. **ملف صوتي محلي**: اختيار أي ملف `MP3 / WAV / OGG` من جهازك، أو وضع ملف باسم `track.mp3` داخل مجلد `public/audio/`.
3. **أجواء هادئة**: مؤثر صوتي ليلي مع همس شريط خفيف يُولَّد مباشرةً داخل المتصفح عبر Web Audio API دون تحميل ملفات خارجية.

> لا يحتوي المستودع على أي ملفات صوتية محمية بحقوق النشر.

### 6. التجاوب مع الهواتف والخصوصية

- تصميم مخصّص ومريح لجميع مقاسات الشاشات من الهواتف الصغيرة حتى الشاشات الكبيرة.
- لا يتطلب تسجيل دخول، ولا يحتوي على أدوات تتبع، ولا يرفع أي صورة إلى الإنترنت.
- نوافذ مدمجة باللغتين لكل من: **سياسة الخصوصية**، **سياسة الاستخدام**، **الترخيص (MIT)**، **سياسة المساهمة**، و**قواعد السلوك**.

---

## التشغيل المحلي والنشر

```bash
# استنساخ المشروع
git clone https://github.com/wsl-iq/Y2K.git
cd Y2K

# تثبيت الاعتماديات
npm install

# تشغيل بيئة التطوير
npm run dev

# فحص الأنواع وبناء نسخة الإنتاج
npm run lint
npm run build
```

للنشر التلقائي عبر **GitHub Pages**، يحتوي المستودع على ملف `.github/workflows/deploy.yml`:
1. ارفع المشروع إلى مستودع **Y2K** على GitHub.
2. انتقل إلى **Settings → Pages**.
3. اختر **Source: GitHub Actions**.

---

## المساهمة والترخيص

المشروع منشور تحت **رخصة MIT** (`© 2026 wsl-iq`). نرحب بالاقتراحات والتحسينات عبر GitHub بشرط الحفاظ على المعالجة المحلية للصور، ودعم العربية (RTL) والإنجليزية (LTR)، والتجاوب مع جميع الشاشات.

---

## المطور

- **Instagram**: [@g6xs0r](https://www.instagram.com/g6xs0r/)
- **GitHub**: [github.com/wsl-iq](https://github.com/wsl-iq)
- **الموقع الشخصي**: [wsl-iq.github.io](https://wsl-iq.github.io/)

© 2026 **u weren't here i really miss you** — تطوير [wsl-iq](https://github.com/wsl-iq).

</div>
