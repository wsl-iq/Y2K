import React, { useEffect, useState } from 'react';
import { Download, Lock, Unlock, X } from 'lucide-react';
import {
  formatFileSize,
  renderExportBlob,
  triggerDownload,
} from '../lib/export';
import { SITE_FULL_NAME, TranslationDict } from '../lib/i18n';
import { getOutputDimensions } from '../lib/imageProcessing';
import { ExportFormat, ExportOptions, FilterSettings } from '../lib/types';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDict['exportModal'];
  sourceImage: HTMLImageElement | null;
  settings: FilterSettings;
  presetName: string;
}

const FORMAT_OPTIONS: { value: ExportFormat; label: string }[] = [
  { value: 'image/png', label: 'PNG' },
  { value: 'image/jpeg', label: 'JPEG' },
  { value: 'image/webp', label: 'WebP' },
];

export const ExportModal: React.FC<ExportModalProps> = ({
  open,
  onClose,
  t,
  sourceImage,
  settings,
  presetName,
}) => {
  const [format, setFormat] = useState<ExportFormat>('image/jpeg');
  const [quality, setQuality] = useState(92);
  const [preserveDimensions, setPreserveDimensions] = useState(true);
  const [customWidth, setCustomWidth] = useState(1600);
  const [customHeight, setCustomHeight] = useState(1200);
  const [lockAspect, setLockAspect] = useState(true);
  const [includeEffects, setIncludeEffects] = useState(true);
  const [includeFrame, setIncludeFrame] = useState(false);
  const [includeDateStamp, setIncludeDateStamp] = useState(settings.film.dateStamp);
  const [frameLabel, setFrameLabel] = useState(SITE_FULL_NAME);
  const [isExporting, setIsExporting] = useState(false);
  const [estimatedSize, setEstimatedSize] = useState<string>('');
  const [outputDims, setOutputDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const aspect = sourceImage
    ? (() => {
        const d = getOutputDimensions(
          sourceImage.naturalWidth || 1200,
          sourceImage.naturalHeight || 900,
          settings.composition
        );
        return d.width / Math.max(1, d.height);
      })()
    : 4 / 3;

  useEffect(() => {
    if (!open || !sourceImage) return;
    const base = getOutputDimensions(
      sourceImage.naturalWidth || 1200,
      sourceImage.naturalHeight || 900,
      settings.composition
    );
    setCustomWidth(base.width);
    setCustomHeight(base.height);
    setOutputDims({ w: base.width, h: base.height });
    setIncludeDateStamp(settings.film.dateStamp);
    setErrorMsg(null);
  }, [open, sourceImage, settings.composition, settings.film.dateStamp]);

  useEffect(() => {
    if (!open || !sourceImage) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const opts: ExportOptions = {
          format,
          quality: quality / 100,
          preserveDimensions,
          customWidth,
          customHeight,
          includeEffects,
          includeFrame,
          includeDateStamp,
          frameLabel,
        };
        const { blob, width, height } = await renderExportBlob(sourceImage, settings, opts);
        if (!cancelled) {
          setEstimatedSize(formatFileSize(blob.size));
          setOutputDims({ w: width, h: height });
        }
      } catch {
        if (!cancelled) setEstimatedSize('');
      }
    }, 220);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    open,
    sourceImage,
    settings,
    format,
    quality,
    preserveDimensions,
    customWidth,
    customHeight,
    includeEffects,
    includeFrame,
    includeDateStamp,
    frameLabel,
  ]);

  if (!open) return null;

  const handleWidthChange = (nextW: number) => {
    const clamped = Math.max(128, Math.min(4096, nextW || 128));
    setCustomWidth(clamped);
    if (lockAspect) {
      setCustomHeight(Math.max(128, Math.round(clamped / aspect)));
    }
  };

  const handleHeightChange = (nextH: number) => {
    const clamped = Math.max(128, Math.min(4096, nextH || 128));
    setCustomHeight(clamped);
    if (lockAspect) {
      setCustomWidth(Math.max(128, Math.round(clamped * aspect)));
    }
  };

  const handleDownload = async () => {
    if (!sourceImage) return;
    setIsExporting(true);
    setErrorMsg(null);
    try {
      const opts: ExportOptions = {
        format,
        quality: quality / 100,
        preserveDimensions,
        customWidth,
        customHeight,
        includeEffects,
        includeFrame,
        includeDateStamp,
        frameLabel,
      };
      const { blob } = await renderExportBlob(sourceImage, settings, opts);
      triggerDownload(blob, presetName, format);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errorFallback);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto studio-scroll rounded-2xl bg-[#0c0e18] border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.8)] p-5 sm:p-7 space-y-5 sm:space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="export-modal-title" className="font-display text-2xl text-[#e6e9f2]">
              {t.title}
            </h3>
            <p className="text-xs text-[#98a0b8] mt-1 font-mono tabular-nums">
              {outputDims.w} × {outputDims.h} px
              {estimatedSize ? ` · ~${estimatedSize}` : ''}
              {' · '}
              {t.renderedLocally}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancel}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Format Selection */}
        <div className="space-y-2">
          <label className="text-xs text-[#98a0b8] block">{t.format}</label>
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-[#06070d] border border-white/[0.08]">
            {FORMAT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFormat(opt.value)}
                className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  format === opt.value
                    ? 'bg-[#1a1f36] text-[#e6e9f2] border border-[#6cc9d2]/35'
                    : 'text-[#98a0b8] hover:text-[#e6e9f2] border border-transparent'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quality Slider */}
        {format !== 'image/png' && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#98a0b8]">{t.quality}</span>
              <span className="font-mono tabular-nums text-[#6cc9d2]" dir="ltr">
                {quality}%
              </span>
            </div>
            <div dir="ltr">
              <input
                type="range"
                min={30}
                max={100}
                step={1}
                value={quality}
                aria-label={t.quality}
                onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                className="studio-slider"
                style={{
                  background: `linear-gradient(90deg, rgba(108,201,210,0.8) ${((quality - 30) / 70) * 100}%, rgba(255,255,255,0.12) ${((quality - 30) / 70) * 100}%)`,
                  backgroundSize: '100% 2px',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                }}
              />
            </div>
          </div>
        )}

        {/* Dimensions */}
        <div className="space-y-3 border-t border-white/[0.08] pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#98a0b8]">{t.outputResolution}</span>
            <div className="flex items-center gap-1 p-0.5 rounded-md bg-[#06070d] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => setPreserveDimensions(true)}
                className={`px-2.5 py-1 text-[11px] rounded transition-colors cursor-pointer whitespace-nowrap ${
                  preserveDimensions
                    ? 'bg-[#1a1f36] text-[#e6e9f2]'
                    : 'text-[#98a0b8] hover:text-[#e6e9f2]'
                }`}
              >
                {t.original}
              </button>
              <button
                type="button"
                onClick={() => setPreserveDimensions(false)}
                className={`px-2.5 py-1 text-[11px] rounded transition-colors cursor-pointer whitespace-nowrap ${
                  !preserveDimensions
                    ? 'bg-[#1a1f36] text-[#e6e9f2]'
                    : 'text-[#98a0b8] hover:text-[#e6e9f2]'
                }`}
              >
                {t.custom}
              </button>
            </div>
          </div>

          {!preserveDimensions && (
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="text-[11px] text-[#666f8a] block mb-1">{t.width}</label>
                <input
                  type="number"
                  min={128}
                  max={4096}
                  dir="ltr"
                  value={customWidth}
                  onChange={(e) => handleWidthChange(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 text-xs font-mono tabular-nums rounded-lg bg-[#06070d] border border-white/12 text-[#e6e9f2] focus:outline-none focus:border-[#6cc9d2]/60"
                />
              </div>
              <button
                type="button"
                onClick={() => setLockAspect((v) => !v)}
                aria-label={lockAspect ? t.unlockAspect : t.lockAspect}
                className="mt-5 w-9 h-9 rounded-lg flex items-center justify-center border border-white/12 bg-[#06070d] text-[#98a0b8] hover:text-[#6cc9d2] transition-colors cursor-pointer"
              >
                {lockAspect ? (
                  <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <Unlock className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
              </button>
              <div className="flex-1">
                <label className="text-[11px] text-[#666f8a] block mb-1">{t.height}</label>
                <input
                  type="number"
                  min={128}
                  max={4096}
                  dir="ltr"
                  value={customHeight}
                  onChange={(e) => handleHeightChange(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 text-xs font-mono tabular-nums rounded-lg bg-[#06070d] border border-white/12 text-[#e6e9f2] focus:outline-none focus:border-[#6cc9d2]/60"
                />
              </div>
            </div>
          )}
        </div>

        {/* Toggles */}
        <div className="space-y-2.5 border-t border-white/[0.08] pt-4 text-xs">
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="text-[#c5cbe0]">{t.includeEffects}</span>
            <input
              type="checkbox"
              checked={includeEffects}
              onChange={(e) => setIncludeEffects(e.target.checked)}
              className="accent-[#6cc9d2] w-4 h-4 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="text-[#c5cbe0]">{t.includeDateStamp}</span>
            <input
              type="checkbox"
              checked={includeDateStamp}
              disabled={!includeEffects}
              onChange={(e) => setIncludeDateStamp(e.target.checked)}
              className="accent-[#6cc9d2] w-4 h-4 cursor-pointer disabled:opacity-40"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="text-[#c5cbe0]">{t.includeFrame}</span>
            <input
              type="checkbox"
              checked={includeFrame}
              onChange={(e) => setIncludeFrame(e.target.checked)}
              className="accent-[#6cc9d2] w-4 h-4 cursor-pointer"
            />
          </label>
          {includeFrame && (
            <input
              type="text"
              value={frameLabel}
              maxLength={48}
              onChange={(e) => setFrameLabel(e.target.value)}
              placeholder={t.frameCaptionPlaceholder}
              className="w-full px-3 py-2 text-xs rounded-lg bg-[#06070d] border border-white/12 text-[#e6e9f2] focus:outline-none focus:border-[#6cc9d2]/60"
            />
          )}
        </div>

        {errorMsg && <p className="text-xs text-[#f0a0b5]">{errorMsg}</p>}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs text-[#98a0b8] hover:text-[#e6e9f2] transition-colors cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={isExporting || !sourceImage}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.7} />
            {isExporting ? t.rendering : t.download}
          </button>
        </div>
      </div>
    </div>
  );
};
