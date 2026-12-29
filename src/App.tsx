import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AestheticSection } from './components/AestheticSection';
import { ClosingSection } from './components/ClosingSection';
import { EditorSection } from './components/EditorSection';
import { FeelingSection } from './components/FeelingSection';
import { HeroSection } from './components/HeroSection';
import { MusicPlayerDrawer } from './components/MusicPlayerDrawer';
import { Navbar } from './components/Navbar';
import { PolicyModal } from './components/PolicyModal';
import { PresetGallerySection } from './components/PresetGallerySection';
import { ambientAudio } from './lib/ambientAudio';
import { Language, PolicyId, TRANSLATIONS } from './lib/i18n';
import {
  INITIAL_SETTINGS,
  RESET_ALL_SETTINGS,
  SAMPLE_PHOTOS,
  buildSettingsFromPreset,
  cloneFilterSettings,
} from './lib/presets';
import { FilterSettings, PresetDefinition } from './lib/types';

gsap.registerPlugin(ScrollTrigger);

const MAX_HISTORY = 35;
const LANG_STORAGE_KEY = 'uwh-lang';

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const globalUploadRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ar' || saved === 'en' ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  const t = TRANSLATIONS[lang];

  // Sync HTML lang/dir attributes so Cairo font and RTL/LTR apply everywhere
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);
  const [activeImageName, setActiveImageName] = useState<string>('Blue Hour Bridge');
  const [activeSampleId, setActiveSampleId] = useState<string | null>(SAMPLE_PHOTOS[0].id);

  // Non-destructive filter settings + Undo/Redo history stack
  const [settings, setSettings] = useState<FilterSettings>(() =>
    cloneFilterSettings(INITIAL_SETTINGS)
  );
  const [history, setHistory] = useState<FilterSettings[]>(() => [
    cloneFilterSettings(INITIAL_SETTINGS),
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const latestSettingsRef = useRef<FilterSettings>(settings);
  latestSettingsRef.current = settings;

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isMusicOpen, setIsMusicOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyId | null>(null);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const loadImageUrl = useCallback(
    (url: string, name: string, sampleId: string | null) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        setSourceImage(img);
        setActiveImageName(name);
        setActiveSampleId(sampleId);
      };
      img.src = url;
    },
    []
  );

  useEffect(() => {
    loadImageUrl(SAMPLE_PHOTOS[0].url, SAMPLE_PHOTOS[0].title, SAMPLE_PHOTOS[0].id);
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      ambientAudio.stop();
    };
  }, [loadImageUrl]);

  const pushHistory = useCallback(
    (snapshot: FilterSettings) => {
      const cloned = cloneFilterSettings(snapshot);
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const next = [...sliced, cloned];
        if (next.length > MAX_HISTORY) {
          next.shift();
          setHistoryIndex(next.length - 1);
        } else {
          setHistoryIndex(next.length - 1);
        }
        return next;
      });
    },
    [historyIndex]
  );

  const handleUpdateSettings = useCallback(
    (updater: (prev: FilterSettings) => FilterSettings) => {
      setSettings((prev) => {
        const next = updater(prev);
        latestSettingsRef.current = next;
        return next;
      });
    },
    []
  );

  const handleCommitHistory = useCallback(() => {
    pushHistory(latestSettingsRef.current);
  }, [pushHistory]);

  const handleSelectPreset = useCallback(
    (preset: PresetDefinition, scrollToEditor = false) => {
      setSettings((prev) => {
        const next = buildSettingsFromPreset(preset, prev.composition);
        latestSettingsRef.current = next;
        pushHistory(next);
        return next;
      });
      if (scrollToEditor) {
        document.getElementById('editor')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [pushHistory]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    const next = cloneFilterSettings(history[nextIdx]);
    latestSettingsRef.current = next;
    setSettings(next);
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    const next = cloneFilterSettings(history[nextIdx]);
    latestSettingsRef.current = next;
    setSettings(next);
  }, [history, historyIndex]);

  const handleResetAll = useCallback(() => {
    const next = cloneFilterSettings(RESET_ALL_SETTINGS);
    latestSettingsRef.current = next;
    setSettings(next);
    pushHistory(next);
  }, [pushHistory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const handleUploadFile = useCallback(
    (file: File) => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      const url = URL.createObjectURL(file);
      objectUrlRef.current = url;
      loadImageUrl(url, file.name, null);
      document.getElementById('editor')?.scrollIntoView({ behavior: 'smooth' });
    },
    [loadImageUrl]
  );

  const handleSelectSample = useCallback(
    (sampleId: string) => {
      const found = SAMPLE_PHOTOS.find((s) => s.id === sampleId);
      if (!found) return;
      loadImageUrl(found.url, found.title, found.id);
    },
    [loadImageUrl]
  );

  const handleGlobalUploadClick = useCallback(() => {
    globalUploadRef.current?.click();
  }, []);

  const handleToggleAmbient = useCallback(async () => {
    const playing = await ambientAudio.toggle();
    setIsAudioPlaying(playing);
  }, []);

  // GSAP ScrollTrigger cinematic choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 26,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('[data-hero-parallax]', {
        yPercent: 18,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = document.querySelector<HTMLElement>('[data-horizontal-track]');
        if (track) {
          const distance = Math.max(0, track.scrollWidth - window.innerWidth + 80);
          gsap.to(track, {
            x: -distance,
            ease: 'none',
            scrollTrigger: {
              trigger: '#aesthetic',
              start: 'top 15%',
              end: () => `+=${Math.max(600, distance * 0.9)}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      const presetCards = gsap.utils.toArray<HTMLElement>('[data-preset-card]');
      if (presetCards.length > 0) {
        gsap.from(presetCards, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#presets',
            start: 'top 78%',
            once: true,
          },
        });
      }

      gsap.to('[data-feeling-parallax]', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: '#feeling',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('[data-feeling-phrase]').forEach((phrase) => {
        gsap.fromTo(
          phrase,
          { opacity: 0.15, filter: 'blur(6px)', y: 24 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: phrase,
              start: 'top 84%',
              end: 'top 45%',
              scrub: 0.6,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#06070d] text-[#e6e9f2] ${
        lang === 'ar' ? 'font-arabic' : 'font-sans'
      }`}
    >
      <input
        ref={globalUploadRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && /^image\/(jpe?g|png|webp)$/i.test(file.type)) {
            handleUploadFile(file);
          }
          e.target.value = '';
        }}
        className="hidden"
      />

      <Navbar
        lang={lang}
        t={t}
        onToggleLang={handleToggleLang}
        onUploadClick={handleGlobalUploadClick}
      />

      <main>
        <HeroSection
          t={t.hero}
          isMusicOpen={isMusicOpen}
          isAudioPlaying={isAudioPlaying}
          onToggleMusic={() => setIsMusicOpen((v) => !v)}
          onUploadClick={handleGlobalUploadClick}
          onStartEditing={() =>
            document.getElementById('editor')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <AestheticSection t={t.aesthetic} />

        <EditorSection
          t={t}
          sourceImage={sourceImage}
          activeImageName={activeImageName}
          activeSampleId={activeSampleId}
          settings={settings}
          canUndo={historyIndex > 0}
          canRedo={historyIndex < history.length - 1}
          isMusicOpen={isMusicOpen}
          isAudioPlaying={isAudioPlaying}
          onToggleMusic={() => setIsMusicOpen((v) => !v)}
          onUploadFile={handleUploadFile}
          onSelectSample={handleSelectSample}
          onSelectPreset={(preset) => handleSelectPreset(preset, false)}
          onUpdateSettings={handleUpdateSettings}
          onCommitHistory={handleCommitHistory}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onResetAll={handleResetAll}
        />

        <PresetGallerySection
          t={t.presetsSection}
          sourceImage={sourceImage}
          activePresetId={settings.presetId}
          onApplyPreset={(preset) => handleSelectPreset(preset, true)}
        />

        <FeelingSection t={t.feeling} />

        <ClosingSection
          tClosing={t.closing}
          tFooter={t.footer}
          onCreateClick={handleGlobalUploadClick}
          onOpenPolicy={setActivePolicy}
        />
      </main>

      <MusicPlayerDrawer
        open={isMusicOpen}
        onClose={() => setIsMusicOpen(false)}
        t={t.music}
        isAmbientPlaying={isAudioPlaying}
        onToggleAmbient={handleToggleAmbient}
      />

      <PolicyModal
        policy={activePolicy ? t.policies[activePolicy] : null}
        closeLabel={lang === 'ar' ? 'إغلاق' : 'Close'}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
