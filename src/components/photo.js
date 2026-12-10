// The six photographs live in public/photos as WebP at 800, 1200 and 1600 px wide.
export const srcSet = (name) =>
  [800, 1200, 1600].map((w) => `photos/${name}-${w}.webp ${w}w`).join(', ')
export const src = (name, w = 1200) => `photos/${name}-${w}.webp`
