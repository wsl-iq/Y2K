import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ImagePlus, MoveHorizontal, X } from 'lucide-react';
import { TranslationDict } from '../lib/i18n';
import { renderImageToCanvas } from '../lib/imageProcessing';
import { FilterSettings } from '../lib/types';

interface ComparisonViewportProps {
  sourceImage: HTMLImageElement | null;
  settings: FilterSettings;
  t: TranslationDict['editor'];
  compareMode: boolean;
  showOriginalOnly: boolean;
  isDraggingFile: boolean;
  isFullscreen?: boolean;
  onCloseFullscreen?: () => void;
  onUploadClick: () => void;
  onFileDrop: (file: File) => void;
  onDragStateChange: (dragging: boolean) => void;
}

export const ComparisonViewport: React.FC<ComparisonViewportProps> = ({
  sourceImage,
  settings,
  t,
  compareMode,
  showOriginalOnly,
  isDraggingFile,
  isFullscreen = false,
  onCloseFullscreen,
  onUploadClick,
  onFileDrop,
  onDragStateChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const filteredCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const originalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const [canvasDims, setCanvasDims] = useState<{ w: number; h: number }>({ w: 4, h: 3 });

  useEffect(() => {
    if (!sourceImage || !sourceImage.complete || sourceImage.naturalWidth === 0) return;

    const rafId = requestAnimationFrame(() => {
      const filteredCanvas = filteredCanvasRef.current;
      const originalCanvas = originalCanvasRef.current;
      if (!filteredCanvas || !originalCanvas) return;

      const maxDim = isFullscreen ? 1440 : 960;
      renderImageToCanvas(sourceImage, settings, filteredCanvas, {
        maxDim,
        applyEffects: true,
        includeDateStamp: settings.film.dateStamp,
        baseOnlyCanvas: originalCanvas,
      });

      setCanvasDims({ w: filteredCanvas.width, h: filteredCanvas.height });
    });

    return () => cancelAnimationFrame(rafId);
  }, [sourceImage, settings, isFullscreen]);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(2, Math.min(98, next)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!compareMode || showOriginalOnly) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsSliding(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSliding) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsSliding(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDraggingFile) onDragStateChange(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget === e.target) {
      onDragStateChange(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragStateChange(false);
    const file = e.dataTransfer.files?.[0];
    if (file && /^image\/(jpe?g|png|webp)$/i.test(file.type)) {
      onFileDrop(file);
    }
  };

  return (
    <div
      className={`relative flex items-center justify-center w-full h-full overflow-hidden select-none ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#05060b]/96 p-4 md:p-10'
          : 'min-h-[260px] sm:min-h-[380px] md:min-h-[480px] lg:min-h-[560px]'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {isFullscreen && onCloseFullscreen && (
        <button
          type="button"
          onClick={onCloseFullscreen}
          aria-label={t.closeFullscreen}
          className="absolute top-4 end-4 sm:top-5 sm:end-5 z-30 flex items-center justify-center w-10 h-10 rounded-full bg-[#111423]/90 border border-white/15 text-[#e6e9f2] hover:border-[#6cc9d2]/60 hover:text-[#6cc9d2] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>
      )}

      {!sourceImage ? (
        <button
          type="button"
          onClick={onUploadClick}
          className="group flex flex-col items-center justify-center gap-4 p-8 sm:p-12 border border-dashed border-white/15 rounded-2xl bg-[#0b0d17]/70 hover:border-[#6cc9d2]/45 hover:bg-[#0e1222]/80 transition-colors cursor-pointer max-w-md text-center"
        >
          <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#6cc9d2] group-hover:scale-105 transition-transform">
            <ImagePlus className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <div className="space-y-1.5">
            <p className="font-display text-2xl text-[#e6e9f2]">{t.dropTitle}</p>
            <p className="text-xs text-[#98a0b8] leading-relaxed">{t.dropSub}</p>
          </div>
        </button>
      ) : (
        <div
          ref={containerRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative max-w-full max-h-full overflow-hidden rounded-lg shadow-[0_28px_80px_rgba(0,0,0,0.68)] border border-white/[0.08] ${
            compareMode && !showOriginalOnly ? 'cursor-ew-resize touch-none' : ''
          }`}
          style={{
            aspectRatio: `${canvasDims.w} / ${canvasDims.h}`,
            maxHeight: isFullscreen ? 'calc(100vh - 96px)' : 'min(58vh, 620px)',
          }}
        >
          {/* Filtered Output Canvas */}
          <canvas
            ref={filteredCanvasRef}
            className="block w-full h-full object-contain"
            aria-label={t.filtered}
          />

          {/* Original Canvas clipped for Before/After comparison */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{
              clipPath: showOriginalOnly
                ? 'inset(0 0 0 0)'
                : compareMode
                ? `inset(0 ${100 - splitPct}% 0 0)`
                : 'inset(0 100% 0 0)',
            }}
          >
            <canvas
              ref={originalCanvasRef}
              className="block w-full h-full object-contain"
              aria-label={t.original}
            />
          </div>

          {/* Interactive Comparison Labels */}
          {(compareMode || showOriginalOnly) && (
            <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 text-[11px] font-medium tracking-wide text-[#e6e9f2]/92 bg-[#06070d]/70 backdrop-blur-sm px-2.5 py-1 rounded">
              {t.original}
            </div>
          )}
          {compareMode && !showOriginalOnly && (
            <div className="pointer-events-none absolute top-2.5 right-2.5 sm:top-3 sm:right-3 text-[11px] font-medium tracking-wide text-[#e6e9f2]/92 bg-[#06070d]/70 backdrop-blur-sm px-2.5 py-1 rounded">
              {t.filtered}
            </div>
          )}

          {/* Vertical Drag Divider */}
          {compareMode && !showOriginalOnly && (
            <div
              className="absolute top-0 bottom-0 w-[1px] bg-white/80 pointer-events-none shadow-[0_0_12px_rgba(108,201,210,0.45)]"
              style={{ left: `${splitPct}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0b0d17]/90 border border-white/50 flex items-center justify-center text-[#e6e9f2] shadow-lg">
                <MoveHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Drag & Drop File Overlay */}
      {isDraggingFile && (
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-[#6cc9d2]/75 bg-[#06070d]/82 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-20">
          <ImagePlus className="w-8 h-8 text-[#6cc9d2]" strokeWidth={1.4} />
          <p className="font-display text-2xl text-[#e6e9f2]">{t.releaseToLoad}</p>
        </div>
      )}
    </div>
  );
};
