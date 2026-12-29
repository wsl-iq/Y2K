export type AspectRatioOption =
  | 'original'
  | '1:1'
  | '4:3'
  | '3:4'
  | '16:9'
  | '9:16';

export type EditorTab =
  | 'presets'
  | 'color'
  | 'vhs'
  | 'film'
  | 'grade'
  | 'crop';

export type ExportFormat = 'image/png' | 'image/jpeg' | 'image/webp';

export interface ColorAdjustments {
  brightness: number;   // -100 to 100
  contrast: number;     // -100 to 100
  saturation: number;   // -100 to 100
  exposure: number;     // -100 to 100
  temperature: number;  // -100 to 100 (cool to warm)
  tint: number;         // -100 to 100 (green to magenta)
  hue: number;          // -180 to 180
  highlights: number;   // -100 to 100
  shadows: number;      // -100 to 100
  gamma: number;        // 0.4 to 2.2 (1.0 neutral)
}

export interface RetroVHSEffects {
  vhsIntensity: number;         // 0 to 100
  scanlines: number;            // 0 to 100
  rgbSplit: number;             // 0 to 100
  chromaticAberration: number;  // 0 to 100
  digitalNoise: number;         // 0 to 100
  pixelation: number;           // 0 to 100
  glitchIntensity: number;      // 0 to 100
  colorBleeding: number;        // 0 to 100
  horizontalDistortion: number; // 0 to 100
}

export interface FilmEffects {
  filmGrain: number;   // 0 to 100
  grainSize: number;   // 1 to 4
  vignette: number;    // 0 to 100
  blur: number;        // 0 to 100
  fade: number;        // 0 to 100
  lightLeaks: number;  // 0 to 100
  bloom: number;       // 0 to 100
  glow: number;        // 0 to 100
  sharpness: number;   // 0 to 100
  dateStamp: boolean;
  dateStampText: string;
}

export interface ColorGrading {
  shadowColor: string;
  midtoneColor: string;
  highlightColor: string;
  balance: number;     // 0 to 100
  neonAccentColor: string;
  neonIntensity: number; // 0 to 100
}

export interface CompositionSettings {
  aspectRatio: AspectRatioOption;
  rotation: number;      // 0, 90, 180, 270
  fineRotate: number;    // -15 to 15
  flipX: boolean;
  flipY: boolean;
  zoom: number;          // 1 to 2.5
  offsetX: number;       // -50 to 50
  offsetY: number;       // -50 to 50
}

export interface FilterSettings {
  presetId: string;
  intensity: number; // 0 to 100 (overall filter strength)
  color: ColorAdjustments;
  vhs: RetroVHSEffects;
  film: FilmEffects;
  grade: ColorGrading;
  composition: CompositionSettings;
}

export interface PresetDefinition {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  moodTags: string[];
  settings: Omit<FilterSettings, 'presetId' | 'composition'>;
  recommendedAspect?: AspectRatioOption;
  previewImage: string;
}

export interface ExportOptions {
  format: ExportFormat;
  quality: number; // 0.1 to 1.0
  preserveDimensions: boolean;
  customWidth: number;
  customHeight: number;
  includeEffects: boolean;
  includeFrame: boolean;
  includeDateStamp: boolean;
  frameLabel: string;
}

export interface SamplePhoto {
  id: string;
  title: string;
  url: string;
  caption: string;
}
