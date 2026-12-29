import React, { useMemo, useRef, useState } from 'react';
import {
  Crop,
  Download,
  Eye,
  EyeOff,
  Film,
  FlipHorizontal2,
  FlipVertical2,
  ImagePlus,
  Layers2,
  Maximize2,
  Music2,
  Palette,
  Redo2,
  RotateCcw,
  RotateCw,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import { TranslationDict } from '../lib/i18n';
import { PRESETS, SAMPLE_PHOTOS } from '../lib/presets';
import {
  AspectRatioOption,
  EditorTab,
  FilterSettings,
  PresetDefinition,
} from '../lib/types';
import { ComparisonViewport } from './ComparisonViewport';
import { CustomSlider } from './CustomSlider';
import { ExportModal } from './ExportModal';
import { PresetThumb } from './PresetThumb';

interface EditorSectionProps {
  t: TranslationDict;
  sourceImage: HTMLImageElement | null;
  activeImageName: string;
  activeSampleId: string | null;
  settings: FilterSettings;
  canUndo: boolean;
  canRedo: boolean;
  isMusicOpen: boolean;
  isAudioPlaying: boolean;
  onToggleMusic: () => void;
  onUploadFile: (file: File) => void;
  onSelectSample: (sampleId: string) => void;
  onSelectPreset: (preset: PresetDefinition) => void;
  onUpdateSettings: (updater: (prev: FilterSettings) => FilterSettings) => void;
  onCommitHistory: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onResetAll: () => void;
}

export const EditorSection: React.FC<EditorSectionProps> = ({
  t,
  sourceImage,
  activeImageName,
  activeSampleId,
  settings,
  canUndo,
  canRedo,
  isMusicOpen,
  isAudioPlaying,
  onToggleMusic,
  onUploadFile,
  onSelectSample,
  onSelectPreset,
  onUpdateSettings,
  onCommitHistory,
  onUndo,
  onRedo,
  onResetAll,
}) => {
  const te = t.editor;
  const [activeTab, setActiveTab] = useState<EditorTab>('presets');
  const [compareMode, setCompareMode] = useState(true);
  const [showOriginalOnly, setShowOriginalOnly] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!isFullscreen && !isExportOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isExportOpen) setIsExportOpen(false);
        else if (isFullscreen) setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, isExportOpen]);

  const tabs: {
    id: EditorTab;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { id: 'presets', label: te.tabs.presets, icon: Sparkles },
    { id: 'color', label: te.tabs.color, icon: SlidersHorizontal },
    { id: 'vhs', label: te.tabs.vhs, icon: Layers2 },
    { id: 'film', label: te.tabs.film, icon: Film },
    { id: 'grade', label: te.tabs.grade, icon: Palette },
    { id: 'crop', label: te.tabs.crop, icon: Crop },
  ];

  const aspectOptions: { value: AspectRatioOption; label: string }[] = [
    { value: 'original', label: te.labels.originalRatio },
    { value: '1:1', label: '1:1' },
    { value: '4:3', label: '4:3' },
    { value: '3:4', label: '3:4' },
    { value: '16:9', label: '16:9' },
    { value: '9:16', label: '9:16' },
  ];

  const activePreset = useMemo(
    () => PRESETS.find((p) => p.id === settings.presetId),
    [settings.presetId]
  );

  const activePresetLabel = activePreset
    ? t.presetsSection.items[activePreset.id]?.name ?? activePreset.name
    : te.customEdit;

  const displayImageName = activeSampleId
    ? te.samples[activeSampleId]?.title ?? activeImageName
    : activeImageName;

  const triggerUpload = () => {
    setUploadError(null);
    fileInputRef.current?.click();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(jpe?g|png|webp)$/i.test(file.type)) {
      setUploadError(te.invalidFileError);
      return;
    }
    setUploadError(null);
    onUploadFile(file);
    e.target.value = '';
  };

  const handleDropFile = (file: File) => {
    setUploadError(null);
    onUploadFile(file);
  };

  return (
    <section
      id="editor"
      className="relative py-16 sm:py-20 md:py-28 px-3 sm:px-6 md:px-10 bg-[#06070d] border-t border-white/[0.06]"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileInput}
        className="hidden"
      />

      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 px-1 sm:px-0">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs text-[#98a0b8] tracking-wide">{te.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#e6e9f2] leading-[1.1] headline-balance">
              {te.heading}
            </h2>
            <p className="text-sm text-[#98a0b8] leading-relaxed max-w-xl">
              {te.subheading}
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={triggerUpload}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-[#14182b] text-[#e6e9f2] border border-white/14 hover:border-[#6cc9d2]/55 hover:text-[#a2e4ea] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5" strokeWidth={1.6} />
              {activeSampleId ? te.uploadPhoto : te.replacePhoto}
            </button>
            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              disabled={!sourceImage}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] disabled:opacity-45 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.7} />
              {te.exportBtn}
            </button>
          </div>
        </div>

        {uploadError && (
          <p className="mb-4 px-1 text-xs text-[#f0a0b5]">{uploadError}</p>
        )}

        {/* Main Studio Workspace Container */}
        <div className="rounded-2xl bg-[#0b0d17] border border-white/[0.08] overflow-hidden shadow-[0_36px_100px_rgba(0,0,0,0.55)]">
          {/* Workspace Top Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3 sm:px-5 py-3 border-b border-white/[0.07] bg-[#0d101d]/90">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs text-[#e6e9f2] font-medium truncate max-w-[170px] sm:max-w-[240px]">
                {displayImageName}
              </span>
              <span className="text-[#666f8a]" aria-hidden="true">·</span>
              <span className="text-xs text-[#98a0b8] whitespace-nowrap truncate">
                {activePresetLabel}
              </span>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto studio-scroll pb-0.5 sm:pb-0">
              {/* Sample image quick switcher */}
              <div className="hidden xl:flex items-center gap-1 me-2 pe-3 border-e border-white/10">
                <span className="text-[11px] text-[#666f8a] me-1">{te.samplesLabel}</span>
                {SAMPLE_PHOTOS.slice(0, 4).map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => onSelectSample(sample.id)}
                    title={te.samples[sample.id]?.title ?? sample.title}
                    className={`w-7 h-5 rounded overflow-hidden border transition-colors cursor-pointer ${
                      activeSampleId === sample.id
                        ? 'border-[#6cc9d2]'
                        : 'border-white/12 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={sample.url}
                      alt={te.samples[sample.id]?.title ?? sample.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onUndo}
                disabled={!canUndo}
                title={`${te.undo} (Ctrl/Cmd+Z)`}
                aria-label={te.undo}
                className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-[#b8c0d9] hover:text-[#e6e9f2] hover:bg-white/[0.06] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
              >
                <Undo2 className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={onRedo}
                disabled={!canRedo}
                title={`${te.redo} (Ctrl/Cmd+Shift+Z)`}
                aria-label={te.redo}
                className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-[#b8c0d9] hover:text-[#e6e9f2] hover:bg-white/[0.06] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
              >
                <Redo2 className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>

              <div className="w-px h-4 bg-white/10 mx-0.5 shrink-0" />

              <button
                type="button"
                onClick={() => {
                  setCompareMode((v) => !v);
                  setShowOriginalOnly(false);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 shrink-0 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  compareMode && !showOriginalOnly
                    ? 'bg-[#1a1f36] text-[#6cc9d2] border border-[#6cc9d2]/35'
                    : 'text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                <Settings2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                {te.compare}
              </button>

              <button
                type="button"
                onClick={() => setShowOriginalOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 shrink-0 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  showOriginalOnly
                    ? 'bg-[#1a1f36] text-[#e6e9f2] border border-white/20'
                    : 'text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                {showOriginalOnly ? (
                  <EyeOff className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
                {te.original}
              </button>

              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 shrink-0 rounded-md text-[11px] font-medium text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.05] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                {te.resetAll}
              </button>

              <div className="w-px h-4 bg-white/10 mx-0.5 shrink-0" />

              <button
                type="button"
                onClick={onToggleMusic}
                title={te.music}
                aria-label={te.music}
                className={`w-8 h-8 shrink-0 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                  isMusicOpen || isAudioPlaying
                    ? 'text-[#6cc9d2] bg-[#1a1f36]'
                    : 'text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.06]'
                }`}
              >
                {isAudioPlaying || isMusicOpen ? (
                  <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <Music2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                disabled={!sourceImage}
                title={te.fullscreen}
                aria-label={te.fullscreen}
                className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.06] disabled:opacity-30 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Main 2-column Studio Body */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_375px] items-stretch">
            {/* Canvas Area + Bottom Quick Preset Strip */}
            <div className="flex flex-col min-w-0 bg-[#070811]">
              <div
                className="flex-1 relative flex items-center justify-center p-3 sm:p-6 md:p-8"
                style={{
                  backgroundImage:
                    'radial-gradient(ellipse at 50% 45%, rgba(35, 40, 74, 0.28), transparent 72%)',
                }}
              >
                <ComparisonViewport
                  sourceImage={sourceImage}
                  settings={settings}
                  t={te}
                  compareMode={compareMode}
                  showOriginalOnly={showOriginalOnly}
                  isDraggingFile={isDraggingFile}
                  isFullscreen={false}
                  onUploadClick={triggerUpload}
                  onFileDrop={handleDropFile}
                  onDragStateChange={setIsDraggingFile}
                />
              </div>

              {/* Compact Bottom Preset Strip */}
              <div className="border-t border-white/[0.07] bg-[#0b0d17] px-3 sm:px-4 py-3">
                <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto studio-scroll pb-1">
                  {PRESETS.map((preset) => {
                    const isActive = settings.presetId === preset.id;
                    const pName =
                      t.presetsSection.items[preset.id]?.name ?? preset.name;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onSelectPreset(preset)}
                        className={`group shrink-0 w-[94px] sm:w-[110px] text-start rounded-lg overflow-hidden transition-all cursor-pointer ${
                          isActive
                            ? 'ring-1 ring-[#6cc9d2] ring-offset-2 ring-offset-[#0b0d17]'
                            : 'opacity-75 hover:opacity-100'
                        }`}
                      >
                        <PresetThumb
                          preset={preset}
                          sourceImage={sourceImage}
                          maxDim={180}
                          className="aspect-[4/3] w-full rounded-md"
                        />
                        <p
                          className={`mt-1.5 text-[11px] truncate transition-colors ${
                            isActive
                              ? 'text-[#e6e9f2] font-medium'
                              : 'text-[#98a0b8] group-hover:text-[#e6e9f2]'
                          }`}
                        >
                          {pName}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right/End Editing Inspector */}
            <aside className="border-t lg:border-t-0 lg:border-s border-white/[0.07] bg-[#0c0e18] flex flex-col max-h-[520px] lg:max-h-[760px]">
              {/* Inspector Tabs */}
              <div className="grid grid-cols-6 border-b border-white/[0.07] bg-[#0a0c15] shrink-0">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex flex-col items-center justify-center gap-1 py-2.5 sm:py-3 px-0.5 text-[10px] font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'text-[#6cc9d2] border-[#6cc9d2] bg-white/[0.025]'
                          : 'text-[#8790aa] border-transparent hover:text-[#e6e9f2] hover:bg-white/[0.015]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                      <span className="truncate max-w-full px-0.5">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Master Intensity Slider */}
              <div className="px-4 sm:px-5 py-3 border-b border-white/[0.06] shrink-0 bg-[#0d101c]">
                <CustomSlider
                  label={te.filterIntensity}
                  value={settings.intensity}
                  min={0}
                  max={100}
                  defaultValue={100}
                  unit="%"
                  resetTitle={te.labels.doubleClickReset}
                  clickResetTitle={te.labels.clickReset}
                  onChange={(v) => onUpdateSettings((p) => ({ ...p, intensity: v }))}
                  onCommit={onCommitHistory}
                />
              </div>

              {/* Scrollable Controls Body */}
              <div className="flex-1 overflow-y-auto studio-scroll px-4 sm:px-5 py-4 space-y-4">
                {activeTab === 'presets' && (
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-[#666f8a] leading-relaxed">
                      {te.presetsHint}
                    </p>
                    <div className="space-y-2">
                      {PRESETS.map((preset) => {
                        const isActive = settings.presetId === preset.id;
                        const pCopy = t.presetsSection.items[preset.id];
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => onSelectPreset(preset)}
                            className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#14192e] border-[#6cc9d2]/45'
                                : 'bg-white/[0.015] border-white/[0.06] hover:border-white/15 hover:bg-white/[0.03]'
                            }`}
                          >
                            <PresetThumb
                              preset={preset}
                              sourceImage={sourceImage}
                              maxDim={140}
                              className="w-16 aspect-[4/3] rounded-md shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-[#e6e9f2] truncate">
                                {preset.index}. {pCopy?.name ?? preset.name}
                              </p>
                              <p className="text-[11px] text-[#8790aa] truncate mt-0.5">
                                {pCopy?.subtitle ?? preset.subtitle}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-white/[0.06]">
                      <p className="text-[11px] text-[#666f8a] mb-2">
                        {te.orSampleFrame}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {SAMPLE_PHOTOS.map((sample) => (
                          <button
                            key={sample.id}
                            type="button"
                            onClick={() => onSelectSample(sample.id)}
                            title={te.samples[sample.id]?.title ?? sample.title}
                            className={`group rounded-lg overflow-hidden border transition-colors cursor-pointer ${
                              activeSampleId === sample.id
                                ? 'border-[#6cc9d2]'
                                : 'border-white/10 hover:border-white/30'
                            }`}
                          >
                            <img
                              src={sample.url}
                              alt={te.samples[sample.id]?.title ?? sample.title}
                              referrerPolicy="no-referrer"
                              className="w-full aspect-[4/3] object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'color' && (
                  <div className="space-y-1">
                    <CustomSlider
                      label={te.sliders.exposure}
                      value={settings.color.exposure}
                      min={-100}
                      max={100}
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, color: { ...p.color, exposure: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.brightness}
                      value={settings.color.brightness}
                      min={-100}
                      max={100}
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, color: { ...p.color, brightness: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.contrast}
                      value={settings.color.contrast}
                      min={-100}
                      max={100}
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, color: { ...p.color, contrast: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.saturation}
                      value={settings.color.saturation}
                      min={-100}
                      max={100}
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, color: { ...p.color, saturation: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <div className="pt-2 mt-2 border-t border-white/[0.06]">
                      <CustomSlider
                        label={te.sliders.temperature}
                        value={settings.color.temperature}
                        min={-100}
                        max={100}
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, color: { ...p.color, temperature: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.tint}
                        value={settings.color.tint}
                        min={-100}
                        max={100}
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, color: { ...p.color, tint: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.hue}
                        value={settings.color.hue}
                        min={-180}
                        max={180}
                        unit="°"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, color: { ...p.color, hue: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                    </div>
                    <div className="pt-2 mt-2 border-t border-white/[0.06]">
                      <CustomSlider
                        label={te.sliders.highlights}
                        value={settings.color.highlights}
                        min={-100}
                        max={100}
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, color: { ...p.color, highlights: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.shadows}
                        value={settings.color.shadows}
                        min={-100}
                        max={100}
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, color: { ...p.color, shadows: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.gamma}
                        value={settings.color.gamma}
                        min={0.4}
                        max={2.2}
                        step={0.02}
                        defaultValue={1.0}
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, color: { ...p.color, gamma: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'vhs' && (
                  <div className="space-y-1">
                    <CustomSlider
                      label={te.sliders.vhsIntensity}
                      value={settings.vhs.vhsIntensity}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, vhs: { ...p.vhs, vhsIntensity: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.scanlines}
                      value={settings.vhs.scanlines}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, vhs: { ...p.vhs, scanlines: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.rgbSplit}
                      value={settings.vhs.rgbSplit}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, vhs: { ...p.vhs, rgbSplit: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.chromaticAberration}
                      value={settings.vhs.chromaticAberration}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({
                          ...p,
                          vhs: { ...p.vhs, chromaticAberration: v },
                        }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.colorBleeding}
                      value={settings.vhs.colorBleeding}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, vhs: { ...p.vhs, colorBleeding: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <div className="pt-2 mt-2 border-t border-white/[0.06]">
                      <CustomSlider
                        label={te.sliders.digitalNoise}
                        value={settings.vhs.digitalNoise}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, vhs: { ...p.vhs, digitalNoise: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.pixelation}
                        value={settings.vhs.pixelation}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, vhs: { ...p.vhs, pixelation: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.glitchIntensity}
                        value={settings.vhs.glitchIntensity}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            vhs: { ...p.vhs, glitchIntensity: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.horizontalDistortion}
                        value={settings.vhs.horizontalDistortion}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            vhs: { ...p.vhs, horizontalDistortion: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'film' && (
                  <div className="space-y-1">
                    <CustomSlider
                      label={te.sliders.filmGrain}
                      value={settings.film.filmGrain}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, film: { ...p.film, filmGrain: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.grainSize}
                      value={settings.film.grainSize}
                      min={1}
                      max={4}
                      step={0.1}
                      defaultValue={1.5}
                      unit="px"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, film: { ...p.film, grainSize: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.vignette}
                      value={settings.film.vignette}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, film: { ...p.film, vignette: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <CustomSlider
                      label={te.sliders.fade}
                      value={settings.film.fade}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, film: { ...p.film, fade: v } }))
                      }
                      onCommit={onCommitHistory}
                    />
                    <div className="pt-2 mt-2 border-t border-white/[0.06]">
                      <CustomSlider
                        label={te.sliders.bloom}
                        value={settings.film.bloom}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, film: { ...p.film, bloom: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.glowHaze}
                        value={settings.film.glow}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, film: { ...p.film, glow: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.lightLeaks}
                        value={settings.film.lightLeaks}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, film: { ...p.film, lightLeaks: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.lensBlur}
                        value={settings.film.blur}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, film: { ...p.film, blur: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.sharpness}
                        value={settings.film.sharpness}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({ ...p, film: { ...p.film, sharpness: v } }))
                        }
                        onCommit={onCommitHistory}
                      />
                    </div>

                    <div className="pt-3 mt-3 border-t border-white/[0.06] space-y-2.5">
                      <label className="flex items-center justify-between text-xs text-[#c5cbe0] cursor-pointer">
                        <span>{te.labels.dateStamp}</span>
                        <input
                          type="checkbox"
                          checked={settings.film.dateStamp}
                          onChange={(e) => {
                            onUpdateSettings((p) => ({
                              ...p,
                              film: { ...p.film, dateStamp: e.target.checked },
                            }));
                            onCommitHistory();
                          }}
                          className="accent-[#6cc9d2] w-4 h-4 cursor-pointer"
                        />
                      </label>
                      {settings.film.dateStamp && (
                        <input
                          type="text"
                          dir="ltr"
                          value={settings.film.dateStampText}
                          maxLength={14}
                          onChange={(e) =>
                            onUpdateSettings((p) => ({
                              ...p,
                              film: { ...p.film, dateStampText: e.target.value },
                            }))
                          }
                          aria-label={te.labels.dateStampAria}
                          className="w-full px-3 py-2 rounded-lg bg-[#06070d] border border-white/12 text-xs font-mono text-[#ffbe85] focus:outline-none focus:border-[#6cc9d2]/60"
                        />
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'grade' && (
                  <div className="space-y-4">
                    <CustomSlider
                      label={te.sliders.colorBalance}
                      value={settings.grade.balance}
                      min={0}
                      max={100}
                      unit="%"
                      resetTitle={te.labels.doubleClickReset}
                      clickResetTitle={te.labels.clickReset}
                      onChange={(v) =>
                        onUpdateSettings((p) => ({ ...p, grade: { ...p.grade, balance: v } }))
                      }
                      onCommit={onCommitHistory}
                    />

                    <div className="space-y-3 pt-2 border-t border-white/[0.06]">
                      {(
                        [
                          { key: 'shadowColor', label: te.labels.shadowColor },
                          { key: 'midtoneColor', label: te.labels.midtoneColor },
                          { key: 'highlightColor', label: te.labels.highlightColor },
                        ] as const
                      ).map((item) => (
                        <div key={item.key} className="flex items-center justify-between gap-3">
                          <span className="text-xs text-[#b8c0d9]">{item.label}</span>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11px] text-[#666f8a] uppercase" dir="ltr">
                              {settings.grade[item.key]}
                            </span>
                            <input
                              type="color"
                              value={settings.grade[item.key]}
                              aria-label={item.label}
                              onChange={(e) =>
                                onUpdateSettings((p) => ({
                                  ...p,
                                  grade: { ...p.grade, [item.key]: e.target.value },
                                }))
                              }
                              onBlur={onCommitHistory}
                              className="studio-color"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 pt-3 border-t border-white/[0.06]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-[#b8c0d9]">{te.labels.neonAccentColor}</span>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] text-[#666f8a] uppercase" dir="ltr">
                            {settings.grade.neonAccentColor}
                          </span>
                          <input
                            type="color"
                            value={settings.grade.neonAccentColor}
                            aria-label={te.labels.neonAccentColor}
                            onChange={(e) =>
                              onUpdateSettings((p) => ({
                                ...p,
                                grade: { ...p.grade, neonAccentColor: e.target.value },
                              }))
                            }
                            onBlur={onCommitHistory}
                            className="studio-color"
                          />
                        </div>
                      </div>
                      <CustomSlider
                        label={te.sliders.accentGlowStrength}
                        value={settings.grade.neonIntensity}
                        min={0}
                        max={100}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            grade: { ...p.grade, neonIntensity: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />

                      <div className="flex items-center gap-2 pt-1">
                        {['#6cc9d2', '#9b89e6', '#c97fb5', '#8ee0b5', '#ebd2b4'].map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() => {
                              onUpdateSettings((p) => ({
                                ...p,
                                grade: { ...p.grade, neonAccentColor: hex },
                              }));
                              onCommitHistory();
                            }}
                            title={hex}
                            aria-label={hex}
                            className={`w-6 h-6 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                              settings.grade.neonAccentColor.toLowerCase() === hex
                                ? 'border-white scale-110'
                                : 'border-white/20'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'crop' && (
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <p className="text-xs text-[#b8c0d9]">{te.labels.aspectRatio}</p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {aspectOptions.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              onUpdateSettings((p) => ({
                                ...p,
                                composition: { ...p.composition, aspectRatio: opt.value },
                              }));
                              onCommitHistory();
                            }}
                            className={`py-2 text-xs font-mono rounded-lg border transition-colors cursor-pointer ${
                              settings.composition.aspectRatio === opt.value
                                ? 'bg-[#1a1f36] text-[#6cc9d2] border-[#6cc9d2]/45'
                                : 'bg-[#06070d] text-[#98a0b8] border-white/[0.08] hover:border-white/20 hover:text-[#e6e9f2]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-white/[0.06]">
                      <p className="text-xs text-[#b8c0d9]">{te.labels.orientation}</p>
                      <div className="grid grid-cols-4 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings((p) => ({
                              ...p,
                              composition: {
                                ...p.composition,
                                rotation: (p.composition.rotation + 270) % 360,
                              },
                            }));
                            onCommitHistory();
                          }}
                          title={te.labels.rotateLeft}
                          className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg bg-[#06070d] border border-white/[0.08] text-[#b8c0d9] hover:border-white/20 hover:text-[#e6e9f2] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span className="text-[10px]" dir="ltr">-90°</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings((p) => ({
                              ...p,
                              composition: {
                                ...p.composition,
                                rotation: (p.composition.rotation + 90) % 360,
                              },
                            }));
                            onCommitHistory();
                          }}
                          title={te.labels.rotateRight}
                          className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg bg-[#06070d] border border-white/[0.08] text-[#b8c0d9] hover:border-white/20 hover:text-[#e6e9f2] transition-colors cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span className="text-[10px]" dir="ltr">+90°</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings((p) => ({
                              ...p,
                              composition: { ...p.composition, flipX: !p.composition.flipX },
                            }));
                            onCommitHistory();
                          }}
                          className={`flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                            settings.composition.flipX
                              ? 'bg-[#1a1f36] text-[#6cc9d2] border-[#6cc9d2]/45'
                              : 'bg-[#06070d] border-white/[0.08] text-[#b8c0d9] hover:border-white/20 hover:text-[#e6e9f2]'
                          }`}
                        >
                          <FlipHorizontal2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span className="text-[10px] truncate max-w-full px-1">{te.labels.flipH}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings((p) => ({
                              ...p,
                              composition: { ...p.composition, flipY: !p.composition.flipY },
                            }));
                            onCommitHistory();
                          }}
                          className={`flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                            settings.composition.flipY
                              ? 'bg-[#1a1f36] text-[#6cc9d2] border-[#6cc9d2]/45'
                              : 'bg-[#06070d] border-white/[0.08] text-[#b8c0d9] hover:border-white/20 hover:text-[#e6e9f2]'
                          }`}
                        >
                          <FlipVertical2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span className="text-[10px] truncate max-w-full px-1">{te.labels.flipV}</span>
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/[0.06] space-y-1">
                      <CustomSlider
                        label={te.sliders.fineAngle}
                        value={settings.composition.fineRotate}
                        min={-15}
                        max={15}
                        step={0.5}
                        unit="°"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            composition: { ...p.composition, fineRotate: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.zoom}
                        value={settings.composition.zoom}
                        min={1}
                        max={2.5}
                        step={0.05}
                        defaultValue={1}
                        formatValue={(v) => `${v.toFixed(2)}×`}
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            composition: { ...p.composition, zoom: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.horizontalPos}
                        value={settings.composition.offsetX}
                        min={-50}
                        max={50}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            composition: { ...p.composition, offsetX: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />
                      <CustomSlider
                        label={te.sliders.verticalPos}
                        value={settings.composition.offsetY}
                        min={-50}
                        max={50}
                        unit="%"
                        resetTitle={te.labels.doubleClickReset}
                        clickResetTitle={te.labels.clickReset}
                        onChange={(v) =>
                          onUpdateSettings((p) => ({
                            ...p,
                            composition: { ...p.composition, offsetY: v },
                          }))
                        }
                        onCommit={onCommitHistory}
                      />
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Fullscreen Comparison Modal */}
      {isFullscreen && (
        <ComparisonViewport
          sourceImage={sourceImage}
          settings={settings}
          t={te}
          compareMode={compareMode}
          showOriginalOnly={showOriginalOnly}
          isDraggingFile={isDraggingFile}
          isFullscreen={true}
          onCloseFullscreen={() => setIsFullscreen(false)}
          onUploadClick={triggerUpload}
          onFileDrop={handleDropFile}
          onDragStateChange={setIsDraggingFile}
        />
      )}

      {/* Export Dialog */}
      <ExportModal
        open={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        t={t.exportModal}
        sourceImage={sourceImage}
        settings={settings}
        presetName={activePreset ? activePreset.name : 'custom'}
      />
    </section>
  );
};
