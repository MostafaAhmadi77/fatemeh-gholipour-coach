// The "FG" monoline mark from logos/final/mark-*.svg, drawn inline so it takes the text color.
export function BrandMark({ className = 'h-6 w-auto', strokeWidth = 22, title }) {
  return (
    <svg
      viewBox="60 110 480 250"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="110" y1="170" x2="110" y2="300" />
        <line x1="152" y1="195" x2="152" y2="275" />
        <path d="M152,235 H300" />
        <path d="M240,300 V208 Q240,170 278,170 H340" />
        <path d="M494.0,190.8 A66,66 0 1 0 511,235 H453" />
      </g>
    </svg>
  );
}
