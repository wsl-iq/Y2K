import React from 'react';

interface CustomSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  defaultValue?: number;
  unit?: string;
  resetTitle?: string;
  clickResetTitle?: string;
  formatValue?: (val: number) => string;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
}

export const CustomSlider: React.FC<CustomSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  defaultValue = 0,
  unit = '',
  resetTitle = 'Double-click to reset',
  clickResetTitle = 'Click to reset value',
  formatValue,
  onChange,
  onCommit,
}) => {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const zeroPct =
    min < 0 && max > 0 ? Math.max(0, Math.min(100, ((0 - min) / (max - min)) * 100)) : 0;

  const isBipolar = min < 0 && max > 0;
  const fillLeft = isBipolar ? Math.min(zeroPct, pct) : 0;
  const fillWidth = isBipolar ? Math.abs(pct - zeroPct) : pct;

  const display = formatValue
    ? formatValue(value)
    : `${isBipolar && value > 0 ? '+' : ''}${Number.isInteger(step) ? Math.round(value) : value.toFixed(2)}${unit}`;

  const isModified = Math.abs(value - defaultValue) > 0.001;

  return (
    <div className="group py-1.5 select-none">
      <div className="flex items-center justify-between gap-3 mb-1">
        <button
          type="button"
          onDoubleClick={() => {
            onChange(defaultValue);
            onCommit?.(defaultValue);
          }}
          title={resetTitle}
          className="text-xs text-[#b8c0d9] group-hover:text-[#e6e9f2] transition-colors text-start truncate cursor-pointer"
        >
          {label}
        </button>
        <button
          type="button"
          dir="ltr"
          onClick={() => {
            if (isModified) {
              onChange(defaultValue);
              onCommit?.(defaultValue);
            }
          }}
          title={isModified ? clickResetTitle : undefined}
          className={`font-mono text-[11px] tabular-nums shrink-0 transition-colors ${
            isModified
              ? 'text-[#6cc9d2] hover:text-[#a2e4ea] cursor-pointer'
              : 'text-[#666f8a] cursor-default'
          }`}
        >
          {display}
        </button>
      </div>

      <div className="relative h-5 flex items-center" dir="ltr">
        {/* Track base */}
        <div className="w-full h-[2px] rounded-full bg-white/10 relative overflow-hidden">
          <div
            className="absolute top-0 bottom-0 rounded-full transition-colors"
            style={{
              left: `${fillLeft}%`,
              width: `${fillWidth}%`,
              background: isModified
                ? 'linear-gradient(90deg, rgba(155, 137, 230, 0.85), rgba(108, 201, 210, 0.95))'
                : 'rgba(208, 214, 236, 0.3)',
            }}
          />
        </div>
        {/* Center notch for bipolar sliders */}
        {isBipolar && (
          <div
            className="absolute w-[1px] h-2 bg-white/25 pointer-events-none"
            style={{ left: `${zeroPct}%` }}
          />
        )}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={label}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          onMouseUp={(e) => onCommit?.(parseFloat((e.target as HTMLInputElement).value))}
          onTouchEnd={(e) => onCommit?.(parseFloat((e.target as HTMLInputElement).value))}
          onKeyUp={(e) => onCommit?.(parseFloat((e.target as HTMLInputElement).value))}
          className="studio-slider absolute inset-0 w-full h-full m-0"
        />
      </div>
    </div>
  );
};
