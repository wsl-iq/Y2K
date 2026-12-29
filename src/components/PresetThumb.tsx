import React, { useEffect, useRef } from 'react';
import { renderImageToCanvas } from '../lib/imageProcessing';
import { buildSettingsFromPreset } from '../lib/presets';
import { PresetDefinition } from '../lib/types';

interface PresetThumbProps {
  preset: PresetDefinition;
  sourceImage: HTMLImageElement | null;
  className?: string;
  maxDim?: number;
}

/**
 * Renders a real canvas-filtered preview thumbnail for a preset using the active source image
 * (or the preset's signature fallback photograph if none is passed).
 */
export const PresetThumb: React.FC<PresetThumbProps> = ({
  preset,
  sourceImage,
  className = '',
  maxDim = 340,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fallbackRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    const paint = (img: HTMLImageElement) => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      const settings = buildSettingsFromPreset(preset, {
        aspectRatio: '4:3',
        rotation: 0,
        fineRotate: 0,
        flipX: false,
        flipY: false,
        zoom: 1,
        offsetX: 0,
        offsetY: 0,
      });
      renderImageToCanvas(img, settings, canvas, {
        maxDim,
        applyEffects: true,
        includeDateStamp: preset.settings.film.dateStamp,
      });
    };

    if (sourceImage && sourceImage.complete && sourceImage.naturalWidth > 0) {
      paint(sourceImage);
    } else {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        fallbackRef.current = img;
        paint(img);
      };
      img.src = preset.previewImage;
    }

    return () => {
      cancelled = true;
    };
  }, [preset, sourceImage, maxDim]);

  return (
    <div
      className={`relative overflow-hidden bg-[#0c0e18] ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 25% 25%, rgba(155,137,230,0.18), transparent 60%), radial-gradient(circle at 80% 80%, rgba(108,201,210,0.15), transparent 60%)',
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block transition-transform duration-500 ease-out"
        aria-label={`${preset.name} preset preview`}
      />
    </div>
  );
};
