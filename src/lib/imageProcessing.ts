import { AspectRatioOption, CompositionSettings, FilterSettings } from './types';

function clamp(v: number, min = 0, max = 255): number {
  return v < min ? min : v > max ? max : v;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean,
    16
  );
  if (Number.isNaN(num)) return [128, 128, 128];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

// Fast deterministic hash for repeatable grain & glitch across frames
function hash2d(x: number, y: number, seed: number): number {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

function parseAspectRatio(ratio: AspectRatioOption): number | null {
  switch (ratio) {
    case '1:1':
      return 1;
    case '4:3':
      return 4 / 3;
    case '3:4':
      return 3 / 4;
    case '16:9':
      return 16 / 9;
    case '9:16':
      return 9 / 16;
    default:
      return null;
  }
}

export function getOutputDimensions(
  srcW: number,
  srcH: number,
  composition: CompositionSettings,
  maxDim?: number
): { width: number; height: number } {
  const isRotated90 = composition.rotation === 90 || composition.rotation === 270;
  const effW = isRotated90 ? srcH : srcW;
  const effH = isRotated90 ? srcW : srcH;

  const targetRatio = parseAspectRatio(composition.aspectRatio);
  let width = effW;
  let height = effH;

  if (targetRatio !== null) {
    const currentRatio = effW / effH;
    if (currentRatio > targetRatio) {
      width = Math.round(effH * targetRatio);
      height = effH;
    } else {
      width = effW;
      height = Math.round(effW / targetRatio);
    }
  }

  if (maxDim && Math.max(width, height) > maxDim) {
    const scale = maxDim / Math.max(width, height);
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));
  }

  return { width, height };
}

/**
 * Draw the original image with non-destructive composition (crop, rotate, flip, zoom, pan).
 */
export function drawComposedBase(
  source: HTMLImageElement | HTMLCanvasElement,
  targetCanvas: HTMLCanvasElement,
  composition: CompositionSettings,
  maxDim?: number
): { width: number; height: number } {
  const srcW =
    source instanceof HTMLImageElement ? source.naturalWidth || source.width : source.width;
  const srcH =
    source instanceof HTMLImageElement ? source.naturalHeight || source.height : source.height;

  const { width, height } = getOutputDimensions(srcW, srcH, composition, maxDim);
  if (targetCanvas.width !== width) targetCanvas.width = width;
  if (targetCanvas.height !== height) targetCanvas.height = height;

  const ctx = targetCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { width, height };

  ctx.save();
  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, width, height);

  const isRotated90 = composition.rotation === 90 || composition.rotation === 270;
  const effSrcW = isRotated90 ? srcH : srcW;
  const effSrcH = isRotated90 ? srcW : srcH;

  // Cover scale inside output frame
  const baseScale = Math.max(width / effSrcW, height / effSrcH);
  // Extra small scale to avoid empty corners during fine rotation
  const fineRad = (Math.abs(composition.fineRotate) * Math.PI) / 180;
  const rotCompensation =
    fineRad > 0
      ? Math.cos(fineRad) +
        Math.sin(fineRad) * Math.max(width / height, height / width)
      : 1;
  const totalScale = baseScale * composition.zoom * Math.max(1, rotCompensation);

  const panX = (composition.offsetX / 100) * width * 0.65;
  const panY = (composition.offsetY / 100) * height * 0.65;

  ctx.translate(width / 2 + panX, height / 2 + panY);
  ctx.rotate(((composition.rotation + composition.fineRotate) * Math.PI) / 180);
  ctx.scale(composition.flipX ? -1 : 1, composition.flipY ? -1 : 1);

  const drawW = srcW * totalScale;
  const drawH = srcH * totalScale;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  return { width, height };
}

function createCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, w);
  c.height = Math.max(1, h);
  return c;
}

function applyConvolutionSharpen(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  amount: number
): void {
  if (amount <= 0) return;
  const copy = new Uint8ClampedArray(data);
  const k = amount * 0.55;
  const center = 1 + 4 * k;

  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const i = (row + x) * 4;
      const up = ((y - 1) * w + x) * 4;
      const down = ((y + 1) * w + x) * 4;
      const left = (row + (x - 1)) * 4;
      const right = (row + (x + 1)) * 4;

      data[i] = clamp(
        copy[i] * center - k * (copy[up] + copy[down] + copy[left] + copy[right])
      );
      data[i + 1] = clamp(
        copy[i + 1] * center -
          k * (copy[up + 1] + copy[down + 1] + copy[left + 1] + copy[right + 1])
      );
      data[i + 2] = clamp(
        copy[i + 2] * center -
          k * (copy[up + 2] + copy[down + 2] + copy[left + 2] + copy[right + 2])
      );
    }
  }
}

export function drawDateStamp(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: string
): void {
  const label = text.trim() || "'03 11 28";
  const fontSize = Math.max(14, Math.round(Math.min(width, height) * 0.044));
  ctx.save();
  ctx.font = `500 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';

  const padX = Math.round(width * 0.055);
  const padY = Math.round(height * 0.05);

  // Subtle warm quartz-LED phosphor glow
  ctx.shadowColor = 'rgba(255, 110, 42, 0.85)';
  ctx.shadowBlur = Math.max(4, fontSize * 0.35);
  ctx.fillStyle = 'rgba(255, 166, 92, 0.92)';
  ctx.fillText(label, width - padX, height - padY);

  // Crisp bright core
  ctx.shadowBlur = Math.max(1, fontSize * 0.08);
  ctx.fillStyle = 'rgba(255, 224, 178, 0.88)';
  ctx.fillText(label, width - padX, height - padY);
  ctx.restore();
}

export function drawAestheticFrame(
  sourceCanvas: HTMLCanvasElement,
  label: string
): HTMLCanvasElement {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const borderX = Math.round(w * 0.045);
  const borderTop = Math.round(h * 0.045);
  const borderBottom = Math.round(h * 0.095);

  const framed = createCanvas(w + borderX * 2, h + borderTop + borderBottom);
  const ctx = framed.getContext('2d');
  if (!ctx) return sourceCanvas;

  // Deep midnight archival matte border
  ctx.fillStyle = '#070811';
  ctx.fillRect(0, 0, framed.width, framed.height);

  // Hairline silver frame rule
  ctx.strokeStyle = 'rgba(218, 224, 240, 0.18)';
  ctx.lineWidth = Math.max(1, Math.round(w * 0.0018));
  ctx.strokeRect(borderX - 1, borderTop - 1, w + 2, h + 2);

  ctx.drawImage(sourceCanvas, borderX, borderTop);

  const fontSize = Math.max(11, Math.round(borderBottom * 0.25));
  const frameText = label || "u weren't here i really miss you";
  const hasArabic = /[\u0600-\u06FF]/.test(frameText);
  ctx.fillStyle = 'rgba(214, 220, 236, 0.72)';
  ctx.font = hasArabic
    ? `500 ${Math.round(fontSize * 1.1)}px "Cairo", sans-serif`
    : `italic ${Math.round(fontSize * 1.25)}px "Cormorant Garamond", Georgia, serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(frameText, borderX, borderTop + h + borderBottom * 0.52);

  ctx.fillStyle = 'rgba(154, 162, 188, 0.52)';
  ctx.font = `400 ${Math.max(9, Math.round(fontSize * 0.72))}px "IBM Plex Mono", ui-monospace, monospace`;
  ctx.textAlign = 'right';
  ctx.fillText(
    'midnight archive · 2003',
    borderX + w,
    borderTop + h + borderBottom * 0.52
  );

  return framed;
}

export interface RenderOptions {
  maxDim?: number;
  applyEffects?: boolean;
  includeDateStamp?: boolean;
  includeFrame?: boolean;
  frameLabel?: string;
  baseOnlyCanvas?: HTMLCanvasElement;
}

/**
 * Full non-destructive, pixel-level rendering pipeline.
 * Separates base composition from color grading, bloom, RGB shift, VHS distortion, grain, and scanlines.
 */
export function renderImageToCanvas(
  source: HTMLImageElement | HTMLCanvasElement,
  settings: FilterSettings,
  targetCanvas: HTMLCanvasElement,
  options: RenderOptions = {}
): HTMLCanvasElement {
  const {
    maxDim = 1100,
    applyEffects = true,
    includeDateStamp = settings.film.dateStamp,
    includeFrame = false,
    frameLabel = "u weren't here i really miss you",
    baseOnlyCanvas,
  } = options;

  // 1. Compose geometric base (crop, rotate, flip, zoom, pan)
  const baseCanvas = baseOnlyCanvas ?? createCanvas(1, 1);
  const { width, height } = drawComposedBase(source, baseCanvas, settings.composition, maxDim);

  if (targetCanvas.width !== width) targetCanvas.width = width;
  if (targetCanvas.height !== height) targetCanvas.height = height;

  const targetCtx = targetCanvas.getContext('2d', { willReadFrequently: true });
  if (!targetCtx) return targetCanvas;

  if (!applyEffects || settings.intensity <= 0) {
    targetCtx.drawImage(baseCanvas, 0, 0);
    return targetCanvas;
  }

  // 2. Working canvas with optional CCD pixelation and soft lens blur
  const workCanvas = createCanvas(width, height);
  const workCtx = workCanvas.getContext('2d', { willReadFrequently: true });
  if (!workCtx) return targetCanvas;

  const { vhs, color, film, grade } = settings;
  const pixelFactor = vhs.pixelation > 0 ? 1 + (vhs.pixelation / 100) * 5.2 : 1;

  if (pixelFactor > 1.08) {
    const pw = Math.max(24, Math.round(width / pixelFactor));
    const ph = Math.max(24, Math.round(height / pixelFactor));
    const mini = createCanvas(pw, ph);
    const miniCtx = mini.getContext('2d');
    if (miniCtx) {
      miniCtx.imageSmoothingEnabled = true;
      miniCtx.drawImage(baseCanvas, 0, 0, pw, ph);
      workCtx.imageSmoothingEnabled = false;
      workCtx.drawImage(mini, 0, 0, width, height);
      workCtx.imageSmoothingEnabled = true;
    }
  } else {
    workCtx.drawImage(baseCanvas, 0, 0);
  }

  // Subtle soft lens blur before pixel manipulation (preserves crisp scanlines & grain after)
  if (film.blur > 0) {
    const blurPx = (film.blur / 100) * Math.max(1.2, Math.min(width, height) * 0.0055);
    const blurCanvas = createCanvas(width, height);
    const bCtx = blurCanvas.getContext('2d');
    if (bCtx) {
      bCtx.filter = `blur(${blurPx.toFixed(2)}px)`;
      bCtx.drawImage(workCanvas, 0, 0);
      workCtx.clearRect(0, 0, width, height);
      workCtx.drawImage(blurCanvas, 0, 0);
    }
  }

  // 3. Pixel-level color adjustments, 3-way color grading, fade, RGB split, color bleed, grain & digital noise
  const imageData = workCtx.getImageData(0, 0, width, height);
  const data = imageData.data;

  // Build gamma LUT for ultra-fast tonal mapping
  const gammaInv = 1 / Math.max(0.35, color.gamma);
  const exposureMult = Math.pow(2, (color.exposure / 100) * 1.15);
  const brightnessOffset = (color.brightness / 100) * 62;
  const contrastFactor =
    (259 * ((color.contrast / 100) * 115 + 255)) /
    (255 * (259 - (color.contrast / 100) * 115));
  const satMult = Math.max(0, 1 + color.saturation / 100);
  const tempShift = (color.temperature / 100) * 34;
  const tintShift = (color.tint / 100) * 26;
  const highlightsAdj = (color.highlights / 100) * 0.42;
  const shadowsAdj = (color.shadows / 100) * 0.48;
  const fadeFloor = (film.fade / 100) * 38;
  const fadeScale = 1 - (film.fade / 100) * 0.14;

  // Hue rotation matrix
  const hueAngle = (color.hue * Math.PI) / 180;
  const cosH = Math.cos(hueAngle);
  const sinH = Math.sin(hueAngle);
  const m00 = 0.213 + cosH * 0.787 - sinH * 0.213;
  const m01 = 0.715 - cosH * 0.715 - sinH * 0.715;
  const m02 = 0.072 - cosH * 0.072 + sinH * 0.928;
  const m10 = 0.213 - cosH * 0.213 + sinH * 0.143;
  const m11 = 0.715 + cosH * 0.285 + sinH * 0.140;
  const m12 = 0.072 - cosH * 0.072 - sinH * 0.283;
  const m20 = 0.213 - cosH * 0.213 - sinH * 0.787;
  const m21 = 0.715 - cosH * 0.715 + sinH * 0.715;
  const m22 = 0.072 + cosH * 0.928 + sinH * 0.072;

  const shadowRgb = hexToRgb(grade.shadowColor);
  const midtoneRgb = hexToRgb(grade.midtoneColor);
  const highlightRgb = hexToRgb(grade.highlightColor);
  const neonRgb = hexToRgb(grade.neonAccentColor);
  const gradeStrength = (grade.balance / 100) * 0.48;
  const neonStrength = (grade.neonIntensity / 100) * 0.42;

  const gammaLut = new Uint8ClampedArray(256);
  for (let i = 0; i < 256; i++) {
    gammaLut[i] = clamp(Math.pow(i / 255, gammaInv) * 255);
  }

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    // Exposure & Brightness
    r = r * exposureMult + brightnessOffset;
    g = g * exposureMult + brightnessOffset;
    b = b * exposureMult + brightnessOffset;

    // Temperature & Tint
    r += tempShift + tintShift * 0.55;
    g -= tintShift * 0.65;
    b -= tempShift - tintShift * 0.4;

    // Contrast
    r = contrastFactor * (r - 128) + 128;
    g = contrastFactor * (g - 128) + 128;
    b = contrastFactor * (b - 128) + 128;

    // Luminance for shadows/highlights/grading
    const lum = clamp(0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

    // Shadows & Highlights recovery/lift
    if (shadowsAdj !== 0) {
      const sWeight = (1 - lum) * (1 - lum);
      const lift = shadowsAdj * sWeight * 95;
      r += lift;
      g += lift;
      b += lift;
    }
    if (highlightsAdj !== 0) {
      const hWeight = lum * lum;
      const push = highlightsAdj * hWeight * 95;
      r += push;
      g += push;
      b += push;
    }

    // Hue rotation
    if (color.hue !== 0) {
      const nr = r * m00 + g * m01 + b * m02;
      const ng = r * m10 + g * m11 + b * m12;
      const nb = r * m20 + g * m21 + b * m22;
      r = nr;
      g = ng;
      b = nb;
    }

    // Saturation
    if (satMult !== 1) {
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      r = gray + (r - gray) * satMult;
      g = gray + (g - gray) * satMult;
      b = gray + (b - gray) * satMult;
    }

    // 3-Way Color Grading (shadows / midtones / highlights)
    if (gradeStrength > 0) {
      const sW = Math.pow(1 - lum, 1.8);
      const hW = Math.pow(lum, 1.8);
      const mW = Math.max(0, 1 - Math.abs(lum - 0.5) * 2);

      const targetR =
        (shadowRgb[0] * sW + midtoneRgb[0] * mW + highlightRgb[0] * hW) /
        Math.max(0.001, sW + mW + hW);
      const targetG =
        (shadowRgb[1] * sW + midtoneRgb[1] * mW + highlightRgb[1] * hW) /
        Math.max(0.001, sW + mW + hW);
      const targetB =
        (shadowRgb[2] * sW + midtoneRgb[2] * mW + highlightRgb[2] * hW) /
        Math.max(0.001, sW + mW + hW);

      const mix = gradeStrength * (0.65 + 0.35 * (sW + hW));
      r = r * (1 - mix) + targetR * mix;
      g = g * (1 - mix) + targetG * mix;
      b = b * (1 - mix) + targetB * mix;
    }

    // Selective Neon Accent on upper midtones / bright lights
    if (neonStrength > 0 && lum > 0.42) {
      const nw = Math.pow((lum - 0.42) / 0.58, 1.4) * neonStrength;
      r = r * (1 - nw * 0.45) + neonRgb[0] * nw * 0.72;
      g = g * (1 - nw * 0.45) + neonRgb[1] * nw * 0.72;
      b = b * (1 - nw * 0.45) + neonRgb[2] * nw * 0.72;
    }

    // Gamma LUT
    r = gammaLut[clamp(Math.round(r))];
    g = gammaLut[clamp(Math.round(g))];
    b = gammaLut[clamp(Math.round(b))];

    // Analog Fade (lifted black floor + gently compressed whites)
    if (fadeFloor > 0) {
      r = fadeFloor + r * fadeScale;
      g = fadeFloor * 0.96 + g * fadeScale;
      b = fadeFloor * 1.12 + b * fadeScale;
    }

    data[i] = clamp(r);
    data[i + 1] = clamp(g);
    data[i + 2] = clamp(b);
  }

  // Sharpness (unsharp mask convolution)
  if (film.sharpness > 0) {
    applyConvolutionSharpen(data, width, height, film.sharpness / 100);
  }

  // 4. Pixel-level VHS effects: Horizontal Distortion, Glitch Bands, RGB Split, Chromatic Aberration, Color Bleeding
  const totalShift =
    (vhs.rgbSplit / 100) * Math.max(1.5, width * 0.014) +
    (vhs.vhsIntensity / 100) * Math.max(0.8, width * 0.004);
  const edgeCA = (vhs.chromaticAberration / 100) * Math.max(1, width * 0.012);
  const bleedAmt = Math.min(0.85, (vhs.colorBleeding / 100) * 0.78);
  const distAmt =
    (vhs.horizontalDistortion / 100) * (width * 0.018) +
    (vhs.vhsIntensity / 100) * (width * 0.004);
  const glitchAmt = vhs.glitchIntensity / 100;

  if (totalShift > 0.2 || edgeCA > 0.2 || bleedAmt > 0.02 || distAmt > 0.2 || glitchAmt > 0.02) {
    const srcCopy = new Uint8ClampedArray(data);
    const halfW = width / 2;
    const halfH = height / 2;

    // Precompute scanline distortion offsets and glitch slices
    const rowOffsets = new Int32Array(height);
    for (let y = 0; y < height; y++) {
      let off = 0;
      if (distAmt > 0.2) {
        const wave = Math.sin(y * 0.085) * 0.55 + Math.sin(y * 0.023 + 1.4) * 0.45;
        const wobble = (hash2d(13, Math.floor(y / 3), 7) - 0.5) * 0.7;
        off += Math.round((wave + wobble) * distAmt);
      }
      if (glitchAmt > 0.02) {
        const band = Math.floor(y / Math.max(6, Math.round(height / 36)));
        const trigger = hash2d(band, 91, 42);
        if (trigger > 1 - glitchAmt * 0.36) {
          const jump = (hash2d(band, 17, 11) - 0.5) * width * 0.09 * glitchAmt;
          off += Math.round(jump);
        }
      }
      rowOffsets[y] = off;
    }

    // Running chroma bleed state
    const bleedKeep = bleedAmt;
    const bleedAdd = 1 - bleedKeep;

    for (let y = 0; y < height; y++) {
      const rowOff = rowOffsets[y];
      const ny = (y - halfH) / halfH;
      const ny2 = ny * ny;
      const rowBase = y * width;

      let prevR = srcCopy[rowBase * 4];
      let prevB = srcCopy[rowBase * 4 + 2];

      for (let x = 0; x < width; x++) {
        const nx = (x - halfW) / halfW;
        const radial = Math.sqrt(nx * nx + ny2);
        const rShift = Math.round(totalShift + edgeCA * radial * nx);
        const bShift = Math.round(-totalShift - edgeCA * radial * nx);

        const gx = Math.min(width - 1, Math.max(0, x + rowOff));
        const rx = Math.min(width - 1, Math.max(0, x + rowOff + rShift));
        const bx = Math.min(width - 1, Math.max(0, x + rowOff + bShift));

        const di = (rowBase + x) * 4;
        let rVal = srcCopy[(rowBase + rx) * 4];
        const gVal = srcCopy[(rowBase + gx) * 4 + 1];
        let bVal = srcCopy[(rowBase + bx) * 4 + 2];

        // Analog horizontal chroma bleeding (soft smear on R/B channels)
        if (bleedKeep > 0.02) {
          rVal = prevR * bleedKeep + rVal * bleedAdd;
          bVal = prevB * bleedKeep + bVal * bleedAdd;
          prevR = rVal;
          prevB = bVal;
        }

        data[di] = clamp(rVal);
        data[di + 1] = clamp(gVal);
        data[di + 2] = clamp(bVal);
      }
    }
  }

  // 5. Film Grain (organic luminance noise scaled by grainSize), Digital Noise & CRT Scanlines
  const grainAmt = (film.filmGrain / 100) * 48;
  const grainBlock = Math.max(1, Math.round(film.grainSize));
  const digNoiseAmt = (vhs.digitalNoise / 100) * 42;
  const vhsLineNoise = (vhs.vhsIntensity / 100) * 26;
  const scanAmt = (vhs.scanlines / 100) * 0.48;
  const scanStride = height > 720 ? 3 : 2;

  if (grainAmt > 0.5 || digNoiseAmt > 0.5 || vhsLineNoise > 0.5 || scanAmt > 0.01) {
    for (let y = 0; y < height; y++) {
      const scanMult =
        scanAmt > 0.01 && y % scanStride === 0 ? 1 - scanAmt : 1;
      // Occasional faint VHS tracking static bar
      const tracking =
        vhsLineNoise > 2 &&
        y > height * 0.88 &&
        hash2d(y, 5, 19) > 0.65
          ? vhsLineNoise * (0.4 + 0.6 * hash2d(y, 29, 3))
          : 0;

      const gy = Math.floor(y / grainBlock);
      const rowBase = y * width;

      for (let x = 0; x < width; x++) {
        const i = (rowBase + x) * 4;
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        if (grainAmt > 0.5) {
          const gx = Math.floor(x / grainBlock);
          const n = (hash2d(gx, gy, 101) - 0.5) * grainAmt;
          // Concentrate grain gently in midtones/shadows like real film stock
          const luma = (r + g + b) / 765;
          const weight = 0.45 + 0.55 * (1 - Math.abs(luma - 0.42));
          const delta = n * weight;
          r += delta;
          g += delta;
          b += delta;
        }

        if (digNoiseAmt > 0.5) {
          r += (hash2d(x, y, 211) - 0.5) * digNoiseAmt;
          g += (hash2d(x, y, 307) - 0.5) * digNoiseAmt * 0.9;
          b += (hash2d(x, y, 401) - 0.5) * digNoiseAmt * 1.15;
        }

        if (tracking > 0) {
          const tn = (hash2d(x, y, 509) - 0.25) * tracking * 2.2;
          r += tn;
          g += tn;
          b += tn;
        }

        if (scanMult < 1) {
          r *= scanMult;
          g *= scanMult;
          b *= scanMult;
        }

        data[i] = clamp(r);
        data[i + 1] = clamp(g);
        data[i + 2] = clamp(b);
      }
    }
  }

  workCtx.putImageData(imageData, 0, 0);

  // 6. Optical Bloom & Dreamy Glow (thresholded bright-pass screen composite)
  if (film.bloom > 0 || film.glow > 0) {
    const bw = Math.max(48, Math.round(width * 0.28));
    const bh = Math.max(48, Math.round(height * 0.28));
    const bloomCanvas = createCanvas(bw, bh);
    const blCtx = bloomCanvas.getContext('2d', { willReadFrequently: true });
    if (blCtx) {
      blCtx.drawImage(workCanvas, 0, 0, bw, bh);
      if (film.bloom > 0) {
        const bData = blCtx.getImageData(0, 0, bw, bh);
        const bd = bData.data;
        const threshold = 132;
        for (let i = 0; i < bd.length; i += 4) {
          const lum = 0.299 * bd[i] + 0.587 * bd[i + 1] + 0.114 * bd[i + 2];
          if (lum < threshold) {
            bd[i] = 0;
            bd[i + 1] = 0;
            bd[i + 2] = 0;
          } else {
            const boost = (lum - threshold) / (255 - threshold);
            bd[i] = clamp(bd[i] * (0.65 + boost * 0.65));
            bd[i + 1] = clamp(bd[i + 1] * (0.6 + boost * 0.6));
            bd[i + 2] = clamp(bd[i + 2] * (0.75 + boost * 0.65));
          }
        }
        blCtx.putImageData(bData, 0, 0);
      }

      const blurRadius = Math.max(6, Math.round(Math.min(bw, bh) * 0.08));
      const softBloom = createCanvas(bw, bh);
      const sbCtx = softBloom.getContext('2d');
      if (sbCtx) {
        sbCtx.filter = `blur(${blurRadius}px)`;
        sbCtx.drawImage(bloomCanvas, 0, 0);

        workCtx.save();
        workCtx.globalCompositeOperation = 'screen';
        if (film.bloom > 0) {
          workCtx.globalAlpha = (film.bloom / 100) * 0.62;
          workCtx.drawImage(softBloom, 0, 0, width, height);
        }
        if (film.glow > 0) {
          // Soft dreamy atmospheric haze glow
          const haze = createCanvas(bw, bh);
          const hzCtx = haze.getContext('2d');
          if (hzCtx) {
            hzCtx.filter = `blur(${Math.round(blurRadius * 1.4)}px)`;
            hzCtx.drawImage(workCanvas, 0, 0, bw, bh);
            workCtx.globalAlpha = (film.glow / 100) * 0.34;
            workCtx.drawImage(haze, 0, 0, width, height);
          }
        }
        workCtx.restore();
      }
    }
  }

  // 7. Light Leaks (soft diagonal atmospheric color washes)
  if (film.lightLeaks > 0) {
    const lkAlpha = (film.lightLeaks / 100) * 0.42;
    workCtx.save();
    workCtx.globalCompositeOperation = 'screen';

    const leftGrad = workCtx.createRadialGradient(
      width * 0.04,
      height * 0.22,
      0,
      width * 0.08,
      height * 0.25,
      width * 0.58
    );
    leftGrad.addColorStop(0, `rgba(201, 127, 181, ${lkAlpha.toFixed(3)})`);
    leftGrad.addColorStop(0.45, `rgba(155, 137, 230, ${(lkAlpha * 0.42).toFixed(3)})`);
    leftGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    workCtx.fillStyle = leftGrad;
    workCtx.fillRect(0, 0, width, height);

    const rightGrad = workCtx.createRadialGradient(
      width * 0.96,
      height * 0.78,
      0,
      width * 0.92,
      height * 0.76,
      width * 0.52
    );
    rightGrad.addColorStop(0, `rgba(108, 201, 210, ${(lkAlpha * 0.85).toFixed(3)})`);
    rightGrad.addColorStop(0.5, `rgba(108, 160, 210, ${(lkAlpha * 0.3).toFixed(3)})`);
    rightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    workCtx.fillStyle = rightGrad;
    workCtx.fillRect(0, 0, width, height);

    workCtx.restore();
  }

  // 8. Vignette
  if (film.vignette > 0) {
    const vigAlpha = (film.vignette / 100) * 0.82;
    const rad = Math.max(width, height) * 0.72;
    const vig = workCtx.createRadialGradient(
      width / 2,
      height / 2,
      rad * 0.34,
      width / 2,
      height / 2,
      rad
    );
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(0.7, `rgba(5, 6, 14, ${(vigAlpha * 0.38).toFixed(3)})`);
    vig.addColorStop(1, `rgba(4, 5, 11, ${vigAlpha.toFixed(3)})`);
    workCtx.fillStyle = vig;
    workCtx.fillRect(0, 0, width, height);
  }

  // 9. Master intensity blend between original composed image & fully processed image
  const blend = Math.max(0, Math.min(1, settings.intensity / 100));
  targetCtx.clearRect(0, 0, width, height);
  if (blend < 0.999) {
    targetCtx.drawImage(baseCanvas, 0, 0);
    targetCtx.save();
    targetCtx.globalAlpha = blend;
    targetCtx.drawImage(workCanvas, 0, 0);
    targetCtx.restore();
  } else {
    targetCtx.drawImage(workCanvas, 0, 0);
  }

  // 10. Optional vintage 2003 quartz date stamp
  if (includeDateStamp) {
    drawDateStamp(targetCtx, width, height, film.dateStampText);
  }

  // 11. Optional archival aesthetic border frame (typically for export)
  if (includeFrame) {
    return drawAestheticFrame(targetCanvas, frameLabel);
  }

  return targetCanvas;
}
