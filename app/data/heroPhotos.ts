export type HeroPhoto = {
  readonly src: string;
  readonly alt: string;
};

export type PhotoStackSlot = {
  readonly x: number;
  readonly y: number;
  readonly rotate: number;
};

export const HERO_PHOTO_TILT_QUERY =
  "(pointer: fine) and (prefers-reduced-motion: no-preference)";

export const MAX_PHOTO_TILT_DEGREES = 5;

export const PHOTO_CARD_SHADOW =
  "0 16px 32px -8px color-mix(in srgb, var(--color-canvas) 90%, transparent)";

export const HERO_PHOTOS: readonly HeroPhoto[] = [
  {
    src: "/photos/1000271045_cleaned.jpg",
    alt: "Srijanabh Bharadwaj photo 1",
  },
  {
    src: "/photos/IMG-20260219-WA0017.jpg",
    alt: "Srijanabh Bharadwaj photo 2",
  },
  {
    src: "/photos/IMG-20260514-WA0152~2.jpg",
    alt: "Srijanabh Bharadwaj photo 3",
  },
  {
    src: "/photos/IMG-20260219-WA0013.jpg",
    alt: "Srijanabh Bharadwaj photo 4",
  },
  {
    src: "/photos/1000271099_cleaned~3.jpg",
    alt: "Srijanabh Bharadwaj photo 5",
  },
];

export const PHOTO_STACK_SLOTS: readonly PhotoStackSlot[] = [
  { x: 0, y: 0, rotate: 0 },
  { x: 8, y: 8, rotate: 2 },
  { x: -8, y: 16, rotate: -3 },
  { x: 8, y: 24, rotate: 1 },
  { x: -8, y: 32, rotate: -1 },
];
