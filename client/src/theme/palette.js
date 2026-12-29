// ─────────────────────────────────────────────────────────────────────────────
// THE COLOR PALETTE — single source of truth for the whole app.
// One dark charcoal theme with lava-orange + jungle-green accents (public site, login pages, both dashboards).
//
// • Tailwind reads it in tailwind.config.js  → classes like bg-ink, bg-surface-card,
//   text-mute, bg-sage, bg-emerald, border-line …
// • JS that can't use classes (Three.js stage, charts, canvas overlays, PWA manifest)
//   imports `palette` / `hex` from here.
// To recolor the site, change the hex values below (and the two hard-coded
// copies noted in README → "Theming": index.html theme-color + public icons).
// ─────────────────────────────────────────────────────────────────────────────

export const palette = {
  // backgrounds
  ink: '#1F1F1F', // page background (charcoal, "Gorilla Fur" family)
  inkDeep: '#171717', // darkest band / footer
  surface: '#292929', // sidebars, sticky headers
  card: '#333333', // cards
  raised: '#3D3D3D', // inputs, chips, hovered cards
  lineStrong: '#4A4A4A', // solid divider / hover fill
  // text
  text: '#F4F1EA', // near-white (Tailwind `white` is remapped to this)
  soft: '#D4D1C9', // secondary body text
  mute: '#A8A59C', // muted text, captions
  // accents
  sage: '#F27D16', // primary accent: buttons (dark text), highlights, badges
  sageDark: '#D9690A', // hover for sage buttons
  sageSoft: '#F8B57A', // light tint
  emerald: '#6B854A', // secondary green: CTA banner, icon chips, check icons
  emeraldDeep: '#264A31', // decorative circles / glows
  // status
  danger: '#E5574F',
  warn: '#E9C46A',
  hot: '#F27D16', // highlighted muscles in 3D
};

// "#RRGGBB" → 0xRRGGBB for Three.js
export const hex = (color) => parseInt(color.slice(1), 16);
