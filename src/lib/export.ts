import { getOutputDimensions, renderImageToCanvas } from './imageProcessing';
import { ExportOptions, FilterSettings } from './types';

function formatToExtension(format: ExportOptions['format']): string {
  switch (format) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/webp':
      return 'webp';
    default:
      return 'png';
  }
}

export async function renderExportBlob(
  source: HTMLImageElement,
  settings: FilterSettings,
  options: ExportOptions
): Promise<{ blob: Blob; width: number; height: number }> {
  const srcW = source.naturalWidth || source.width;
  const srcH = source.naturalHeight || source.height;

  const baseDims = getOutputDimensions(srcW, srcH, settings.composition);
  const targetW = options.preserveDimensions
    ? baseDims.width
    : Math.max(128, Math.min(4096, Math.round(options.customWidth)));
  const targetH = options.preserveDimensions
    ? baseDims.height
    : Math.max(128, Math.min(4096, Math.round(options.customHeight)));

  const renderCanvas = document.createElement('canvas');
  const maxDim = Math.max(targetW, targetH);

  let finalCanvas = renderImageToCanvas(source, settings, renderCanvas, {
    maxDim: Math.min(2800, Math.max(maxDim, 640)),
    applyEffects: options.includeEffects,
    includeDateStamp: options.includeDateStamp && options.includeEffects,
    includeFrame: options.includeFrame,
    frameLabel: options.frameLabel,
  });

  // If custom dimensions were requested (without frame altering proportion), resize cleanly
  if (
    !options.preserveDimensions &&
    !options.includeFrame &&
    (finalCanvas.width !== targetW || finalCanvas.height !== targetH)
  ) {
    const resized = document.createElement('canvas');
    resized.width = targetW;
    resized.height = targetH;
    const rCtx = resized.getContext('2d');
    if (rCtx) {
      rCtx.imageSmoothingEnabled = true;
      rCtx.imageSmoothingQuality = 'high';
      rCtx.drawImage(finalCanvas, 0, 0, targetW, targetH);
      finalCanvas = resized;
    }
  }

  return new Promise((resolve, reject) => {
    finalCanvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not encode exported image.'));
          return;
        }
        resolve({
          blob,
          width: finalCanvas.width,
          height: finalCanvas.height,
        });
      },
      options.format,
      options.format === 'image/png' ? undefined : options.quality
    );
  });
}

export function triggerDownload(
  blob: Blob,
  presetName: string,
  format: ExportOptions['format']
): void {
  const safeName = presetName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const ext = formatToExtension(format);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `u-werent-here-${safeName || 'edit'}.${ext}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
