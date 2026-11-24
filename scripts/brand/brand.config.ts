import type { BrandConfig } from './brand.ts';

/**
 * Social card of constyx: the one image used for link previews and for the GitHub social preview.
 * Edit the values below and run `npm run brand`; the layout itself is in brand.ts.
 * Paths are relative to the folder that holds `public/`.
 */
export default {
  name: 'constyx',
  // The wordmark as HTML. The families are the ones listed in `fonts`; an accent letter is a coloured span.
  wordmark: `<span style="font-family:Mono;font-weight:400;letter-spacing:.04em;color:#1fe85a">ConSty<span style="color:#f4f1ea">x</span></span>`,
  wordmarkSize: 140,
  // One short creative line, specific to this project.
  line: 'The Matrix has you.',
  background: '#020a04',
  // Accent: rules, diamonds, first glow and most lights. Secondary: second glow and some lights.
  primary: '#1fe85a',
  secondary: '#0a9a3a',
  // The icon tile shown on the card.
  icon: 'public/icon-512.png',
  bodyFont: 'Mono',
  fonts: [
    { family: 'Mono', file: 'scripts/brand/fonts/share-tech-mono-400-normal.woff', weight: 400 },
  ],
  output: 'public/og-image.jpg',
} satisfies BrandConfig;
