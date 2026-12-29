/** Anchor for the “500” step — ramps interpolate lightness from here. */
export type SharedBaseColor = {
  lightness: number;
  chroma: number;
  hue: number;
};

export const DEFAULT_BASE: SharedBaseColor = {
  lightness: 0.55,
  chroma: 0.2,
  hue: 250,
};

/** Lightness stops for an illustrative tint → shade ramp. */
export const OKLCH_LIGHTNESS_STOPS = [
  0.97, 0.91, 0.85, 0.79, 0.73, 0.67, 0.61, 0.55, 0.49, 0.43, 0.37,
] as const;

/** Naive HSL generators often space the L channel evenly in percent. */
export const HSL_LIGHTNESS_PERCENTS = [
  94, 88, 82, 76, 70, 64, 58, 52, 46, 40, 34,
] as const;

export function formatOklch(lightness: number, chroma: number, hue: number) {
  return `oklch(${lightness.toFixed(3)} ${chroma.toFixed(3)} ${Math.round(hue)})`;
}

export function formatHsl(hue: number, saturation: number, lightnessPercent: number) {
  return `hsl(${Math.round(hue)} ${saturation.toFixed(1)}% ${lightnessPercent.toFixed(1)}%)`;
}

function parseRgbColor(rgb: string): [number, number, number] | null {
  const match =
    /^rgba?\(\s*([\d.]+)[,%\s]+([\d.]+)[,%\s]+([\d.]+)/i.exec(rgb) ??
    /^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i.exec(rgb);

  if (!match) {
    return null;
  }

  const toByte = (value: string) => {
    const n = Number(value);
    return n <= 1 ? Math.round(n * 255) : Math.round(n);
  };

  return [toByte(match[1]), toByte(match[2]), toByte(match[3])];
}

export function rgbToHsl(
  red: number,
  green: number,
  blue: number,
): { hue: number; saturation: number; lightness: number } {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;

  if (max === min) {
    return { hue: 0, saturation: 0, lightness: lightness * 100 };
  }

  const delta = max - min;
  const saturation =
    lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);

  let hue = 0;
  switch (max) {
    case r:
      hue = ((g - b) / delta + (g < b ? 6 : 0)) * 60;
      break;
    case g:
      hue = ((b - r) / delta + 2) * 60;
      break;
    default:
      hue = ((r - g) / delta + 4) * 60;
      break;
  }

  return { hue, saturation: saturation * 100, lightness: lightness * 100 };
}

let colorProbe: HTMLDivElement | null = null;

function readComputedRgb(cssColor: string): [number, number, number] | null {
  if (typeof document === "undefined") {
    return null;
  }

  colorProbe ??= document.createElement("div");
  colorProbe.style.color = cssColor;
  colorProbe.style.display = "none";
  document.documentElement.append(colorProbe);
  const rgb = getComputedStyle(colorProbe).color;
  return parseRgbColor(rgb);
}

/** Resolve the anchor swatch to HSL so the HSL ramp shares the same base color. */
export function anchorHslFromBase(base: SharedBaseColor) {
  const anchor = formatOklch(base.lightness, base.chroma, base.hue);
  const rgb = readComputedRgb(anchor);

  if (!rgb) {
    return { hue: base.hue, saturation: 70, lightness: base.lightness * 100 };
  }

  return rgbToHsl(...rgb);
}

function chromaForStop(stepLightness: number, baseChroma: number) {
  const distance = Math.abs(stepLightness - 0.55) / 0.55;
  const taper = 1 - distance * 0.55;
  return Math.max(0.02, baseChroma * taper);
}

export function shadesInOklch(base: SharedBaseColor): string[] {
  return OKLCH_LIGHTNESS_STOPS.map((lightness) =>
    formatOklch(lightness, chromaForStop(lightness, base.chroma), base.hue),
  );
}

export function shadesInHsl(base: SharedBaseColor): string[] {
  const anchor = anchorHslFromBase(base);

  return HSL_LIGHTNESS_PERCENTS.map((lightnessPercent) =>
    formatHsl(anchor.hue, anchor.saturation, lightnessPercent),
  );
}

function gradientFromStops(stops: string[]) {
  const last = stops.length - 1;
  const parts = stops.map(
    (color, index) => `${color} ${((index / last) * 100).toFixed(1)}%`,
  );
  return `linear-gradient(to bottom, ${parts.join(", ")})`;
}

export function rampGradientInOklch(base: SharedBaseColor) {
  return gradientFromStops(shadesInOklch(base));
}

export function rampGradientInHsl(base: SharedBaseColor) {
  return gradientFromStops(shadesInHsl(base));
}