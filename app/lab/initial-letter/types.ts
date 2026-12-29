export type InitialLetterMode = "dropped" | "raised" | "modest";

export type InitialLetterConfig = {
  seed: number;
  mode: InitialLetterMode;
  size: number;
  sink: number;
  weight: number;
  accentHue: number;
  accentChroma: number;
  accentLightness: number;
};

export const MODE_DEFAULTS: Record<
  InitialLetterMode,
  Pick<InitialLetterConfig, "size" | "sink">
> = {
  dropped: { size: 3, sink: 3 },
  raised: { size: 3, sink: 1 },
  modest: { size: 1.75, sink: 1 },
};