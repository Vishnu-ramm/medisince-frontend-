export type Palette = {
  blue: number;
  blueDeep: number;
  teal: number;
  crimson: number;
  amber: number;
  violet: number;
  shell: number;
  slab: number;
  glow: number;
  emissive: number;
  ambient: number;
};

export function palette(dark: boolean): Palette {
  return dark
    ? {
        blue: 0x4d93ff,
        blueDeep: 0x1b3f7d,
        teal: 0x2ee6c8,
        crimson: 0xff5d76,
        amber: 0xffbe4d,
        violet: 0x9b8cff,
        shell: 0x9fd8ff,
        slab: 0x0b1728,
        glow: 0x63d7ff,
        emissive: 0.85,
        ambient: 0.55,
      }
    : {
        blue: 0x2f74ea,
        blueDeep: 0x9dc2ff,
        teal: 0x11b9a8,
        crimson: 0xe04b64,
        amber: 0xeb9a26,
        violet: 0x6f68ea,
        shell: 0x3f6c9e,
        slab: 0xf2f7fd,
        glow: 0x63a8ff,
        emissive: 0.28,
        ambient: 0.95,
      };
}
