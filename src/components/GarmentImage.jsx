import { useId, isValidElement, cloneElement, Children } from 'react';

/*
  Hand-drawn SVG clothing illustrations so the shop has pictures without
  needing any image files. Each garment is filled with the product colours
  and an optional pattern (stripes / dots / checks).
*/
const SHAPES = {
  tshirt: {
    body: 'M62 34 L88 22 Q100 40 112 22 L138 34 L176 70 L152 94 L138 82 L138 212 L62 212 L62 82 L48 94 L24 70 Z',
    details: <path d="M88 22 Q100 40 112 22" fill="none" stroke="ACCENT" strokeWidth="4" />,
  },
  hoodie: {
    body: 'M60 40 L84 24 Q100 52 116 24 L140 40 L180 160 L156 168 L140 112 L140 214 L60 214 L60 112 L44 168 L20 160 Z',
    details: (
      <>
        <path d="M84 24 Q100 52 116 24 Q124 6 100 4 Q76 6 84 24 Z" fill="ACCENT" opacity=".55" />
        <path d="M76 150 H124 L130 188 H70 Z" fill="none" stroke="ACCENT" strokeWidth="3" />
        <path d="M94 46 V80 M106 46 V80" stroke="ACCENT" strokeWidth="3" />
      </>
    ),
  },
  jacket: {
    body: 'M60 36 L86 22 L100 36 L114 22 L140 36 L180 170 L156 178 L140 108 L140 216 L60 216 L60 108 L44 178 L20 170 Z',
    details: (
      <>
        <path d="M100 36 V216" stroke="ACCENT" strokeWidth="4" />
        <path d="M86 22 L100 60 L114 22" fill="none" stroke="ACCENT" strokeWidth="4" />
        <rect x="68" y="156" width="22" height="3" fill="ACCENT" />
        <rect x="110" y="156" width="22" height="3" fill="ACCENT" />
      </>
    ),
  },
  pants: {
    body: 'M58 24 H142 L152 218 H110 L100 92 L90 218 H48 Z',
    details: (
      <>
        <rect x="58" y="24" width="84" height="14" fill="ACCENT" opacity=".6" />
        <path d="M100 38 V92" stroke="ACCENT" strokeWidth="3" />
      </>
    ),
  },
  shorts: {
    body: 'M56 40 H144 L156 150 H110 L100 106 L90 150 H44 Z',
    details: (
      <>
        <rect x="56" y="40" width="88" height="14" fill="ACCENT" opacity=".6" />
        <path d="M100 54 V106" stroke="ACCENT" strokeWidth="3" />
      </>
    ),
  },
  dress: {
    body: 'M76 20 L90 20 L100 46 L110 20 L124 20 L128 78 L158 218 H42 L72 78 Z',
    details: (
      <>
        <path d="M72 78 H128" stroke="ACCENT" strokeWidth="6" />
        <path d="M90 20 Q100 52 110 20" fill="none" stroke="ACCENT" strokeWidth="3" />
      </>
    ),
  },
  frock: {
    body: 'M78 22 L92 22 L100 40 L108 22 L122 22 L126 70 L176 212 H24 L74 70 Z',
    details: (
      <>
        <path d="M74 70 H126" stroke="ACCENT" strokeWidth="6" />
        <path d="M50 150 Q100 170 150 150" fill="none" stroke="ACCENT" strokeWidth="3" opacity=".7" />
      </>
    ),
  },
  skirt: {
    body: 'M64 40 H136 L174 206 H26 Z',
    details: (
      <>
        <rect x="64" y="40" width="72" height="14" fill="ACCENT" opacity=".6" />
        <path d="M84 54 L66 206 M100 54 V206 M116 54 L134 206" stroke="ACCENT" strokeWidth="2" opacity=".5" />
      </>
    ),
  },
  top: {
    body: 'M70 24 L84 24 L100 52 L116 24 L130 24 L150 72 L140 84 L136 190 L64 190 L60 84 L50 72 Z',
    details: <path d="M84 24 L100 52 L116 24" fill="none" stroke="ACCENT" strokeWidth="4" />,
  },
  kurta: {
    body: 'M62 30 L88 20 Q100 44 112 20 L138 30 L170 74 L150 96 L138 84 L144 220 H56 L62 84 L50 96 L30 74 Z',
    details: (
      <>
        <path d="M100 38 V120" stroke="ACCENT" strokeWidth="4" />
        <circle cx="100" cy="62" r="2.5" fill="ACCENT" />
        <circle cx="100" cy="82" r="2.5" fill="ACCENT" />
        <circle cx="100" cy="102" r="2.5" fill="ACCENT" />
        <path d="M56 214 H144" stroke="ACCENT" strokeWidth="5" />
      </>
    ),
  },
};

// replace the "ACCENT" placeholder inside the JSX details with the real colour
const withAccent = (node, accent) => {
  if (!isValidElement(node)) return node;
  const props = {};
  for (const k of ['fill', 'stroke']) if (node.props[k] === 'ACCENT') props[k] = accent;
  const kids = node.props.children;
  if (kids === undefined) return cloneElement(node, props);
  return cloneElement(node, props, Children.map(kids, (c) => withAccent(c, accent)));
};

export default function GarmentImage({ type, colors, pattern = 'none', label, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const shape = SHAPES[type] || SHAPES.tshirt;
  const [main, accent] = colors;

  return (
    <svg
      viewBox="0 0 200 240"
      className={`garment ${className}`}
      role="img"
      aria-label={label || type}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={`bg${uid}`} cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FBDCE7" />
        </radialGradient>
        <clipPath id={`clip${uid}`}>
          <path d={shape.body} />
        </clipPath>
        <pattern id={`stripes${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="8" fill={accent} opacity=".85" />
        </pattern>
        <pattern id={`dots${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="3" fill={accent} opacity=".85" />
        </pattern>
        <pattern id={`checks${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill={accent} opacity=".5" />
          <rect x="10" y="10" width="10" height="10" fill={accent} opacity=".5" />
        </pattern>
        <linearGradient id={`shade${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".12" />
          <stop offset=".5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".14" />
        </linearGradient>
      </defs>

      <rect width="200" height="240" fill={`url(#bg${uid})`} />
      <ellipse cx="100" cy="228" rx="62" ry="6" fill="#B0126B" opacity=".12" />

      <g clipPath={`url(#clip${uid})`}>
        <path d={shape.body} fill={main} />
        {pattern !== 'none' && <rect width="200" height="240" fill={`url(#${pattern}${uid})`} />}
        <rect width="200" height="240" fill={`url(#shade${uid})`} />
      </g>
      <path d={shape.body} fill="none" stroke="#2A0A1E" strokeOpacity=".25" strokeWidth="1.5" strokeLinejoin="round" />
      <g>{withAccent(shape.details, accent)}</g>
    </svg>
  );
}
