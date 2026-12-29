// ─────────────────────────────────────────────────────────────────────────────
// THE COLOR PALETTE — single source of truth for the whole app.
// One dark teal theme everywhere (public site, login pages, both dashboards).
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
  ink: '#0A2328', // page background (deep teal-black)
  inkDeep: '#07222A', // darkest band / footer
  surface: '#0F2A30', // sidebars, sticky headers
  card: '#162E34', // cards
  raised: '#1C3840', // inputs, chips, hovered cards
  lineStrong: '#2A474E', // solid divider / hover fill
  // text
  text: '#E9F4F7', // near-white (Tailwind `white` is remapped to this)
  soft: '#C3D5D9', // secondary body text
  mute: '#9DB3B8', // muted text, captions
  // accents
  sage: '#8CBB95', // primary accent: buttons (dark text), highlights, badges
  sageDark: '#79AA83', // hover for sage buttons
  sageSoft: '#B9D8BF', // light tint
  emerald: '#2B8460', // secondary green: CTA banner, icon chips, check icons
  emeraldDeep: '#0F544F', // decorative circles / glows
  // status
  danger: '#E8877A',
  warn: '#E9C46A',
  hot: '#E0796B', // highlighted muscles in 3D
};

// "#RRGGBB" → 0xRRGGBB for Three.js
export const hex = (color) => parseInt(color.slice(1), 16);
