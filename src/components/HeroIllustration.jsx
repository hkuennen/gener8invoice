import { gearGeometry, meshPhase, prefersReducedMotion } from "../utils/gears";

const MODULE = 5;
const SECONDS_PER_TURN = 30; // big gear
const CENTRE = { x: 345, y: 200 };

const BIG = { teeth: 32, module: MODULE, spokes: 6, fill: "url(#hero-gear-gradient)", line: "#334155", detail: "#fff" };
const SMALL = { teeth: 16, module: MODULE, spokes: 4, fill: "#475569", line: "#334155", detail: "#a7f3d0" };
const TINY = { teeth: 12, module: MODULE, spokes: 0, fill: "#fff", line: "#334155", detail: "#38bdf8" };

const rad = (deg) => (deg * Math.PI) / 180;

/** Position of a gear meshing with the big gear, in direction `thetaDeg`. */
const meshedWithBig = (spec, thetaDeg) => {
  const distance = (MODULE * (BIG.teeth + spec.teeth)) / 2;
  return {
    cx: CENTRE.x + distance * Math.cos(rad(thetaDeg)),
    cy: CENTRE.y + distance * Math.sin(rad(thetaDeg)),
    phase: meshPhase(BIG.teeth, 0, spec.teeth, thetaDeg),
    period: (SECONDS_PER_TURN * spec.teeth) / BIG.teeth
  };
};

const Gear = ({ spec, cx, cy, phase, period, direction, animate }) => {
  const g = gearGeometry(spec);
  const { fill, line, detail } = spec;

  return (
    <g transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)})`}>
      <g transform={animate ? undefined : `rotate(${phase})`}>
        {animate && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`${phase} 0 0`}
            to={`${phase + direction * 360} 0 0`}
            dur={`${period}s`}
            repeatCount="indefinite"
          />
        )}
        <path d={g.body} fill={fill} fillRule="evenodd" stroke={line} strokeWidth="1.5" strokeLinejoin="round" />
        {/* pitch circle, dash-dot as in engineering drawings */}
        <circle r={g.r} stroke={detail} strokeWidth="0.75" strokeDasharray="6 3 1 3" opacity="0.7" />
        <circle r={g.rimIn} stroke={line} strokeWidth="1.25" />
        <circle r={g.hub} stroke={line} strokeWidth="1.25" />
        <circle r={g.hub - 3} stroke={detail} strokeWidth="0.75" opacity="0.8" />
        <path d={g.keyway} stroke={line} strokeWidth="1.25" fill={fill} />
        {g.bolts.map((bolt, i) => (
          <circle key={i} cx={bolt.cx} cy={bolt.cy} r={bolt.r} fill={detail} />
        ))}
        <path d={g.ticks} stroke={detail} strokeWidth="0.6" opacity="0.75" />
        <path d={g.centre} stroke={line} strokeWidth="0.75" />
      </g>
    </g>
  );
};

const PRINT_LINES = [
  { x: 72, y: 266, width: 120, delay: 0.2, fill: "#e2e8f0" },
  { x: 72, y: 281, width: 96, delay: 0.5, fill: "#e2e8f0" },
  { x: 72, y: 296, width: 132, delay: 0.8, fill: "#e2e8f0" },
  { x: 72, y: 311, width: 88, delay: 1.1, fill: "#e2e8f0" },
  { x: 222, y: 266, width: 26, delay: 0.3, fill: "#94a3b8" },
  { x: 226, y: 281, width: 22, delay: 0.6, fill: "#94a3b8" },
  { x: 218, y: 296, width: 30, delay: 0.9, fill: "#94a3b8" },
  { x: 224, y: 311, width: 24, delay: 1.2, fill: "#94a3b8" }
];

/**
 * Technical drawing of a gear train next to an A4 sheet being "printed".
 * Purely decorative, so it is hidden from assistive technology.
 */
const HeroIllustration = () => {
  const animate = !prefersReducedMotion();
  const small = meshedWithBig(SMALL, -50);
  const tiny = meshedWithBig(TINY, 70);

  return (
    <svg className="hero-art" viewBox="0 0 520 500" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hero-gear-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#34d399" />
          <stop offset=".4" stopColor="#2dd4bf" />
          <stop offset=".72" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="hero-scan-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2dd4bf" stopOpacity="0" />
          <stop offset="1" stopColor="#2dd4bf" stopOpacity=".35" />
        </linearGradient>
        <filter id="hero-sheet-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0f172a" floodOpacity=".16" />
        </filter>
      </defs>

      {/* construction lines */}
      <g transform="translate(15 -10)" stroke="#94a3b8" strokeWidth="1" opacity=".55">
        <circle cx="330" cy="210" r="118" strokeDasharray="2 5" />
        <circle cx="330" cy="210" r="150" strokeDasharray="1 7" />
        <path d="M180 210H500M330 40V400" strokeDasharray="10 4 2 4" />
      </g>

      {/* gear train: the big gear is drawn last so it sits on top */}
      <Gear spec={SMALL} {...small} direction={-1} animate={animate} />
      <Gear spec={TINY} {...tiny} direction={-1} animate={animate} />
      <Gear
        spec={BIG}
        cx={CENTRE.x}
        cy={CENTRE.y}
        phase={0}
        period={SECONDS_PER_TURN}
        direction={1}
        animate={animate}
      />

      {/* A4 sheet with dimensions */}
      <g transform="translate(-20 0)">
        <g filter="url(#hero-sheet-shadow)">
          <rect x="50" y="128" width="220" height="311" rx="8" fill="#fff" stroke="#cbd5e1" />
        </g>
        <rect x="72" y="152" width="74" height="9" rx="2" fill="#0f172a" />
        <rect x="72" y="168" width="44" height="5" rx="2" fill="#cbd5e1" />
        <rect x="190" y="152" width="58" height="4" rx="2" fill="#cbd5e1" />
        <rect x="190" y="160" width="46" height="4" rx="2" fill="#cbd5e1" />
        <rect x="190" y="168" width="52" height="4" rx="2" fill="#cbd5e1" />
        <rect x="72" y="200" width="70" height="4" rx="2" fill="#94a3b8" />
        <rect x="72" y="208" width="56" height="4" rx="2" fill="#cbd5e1" />
        <rect x="72" y="216" width="62" height="4" rx="2" fill="#cbd5e1" />
        <rect x="72" y="244" width="176" height="12" rx="3" fill="#d1fae5" />
        {PRINT_LINES.map((line) => (
          <rect
            key={`${line.x}-${line.y}`}
            className="hero-art__print-line"
            x={line.x}
            y={line.y}
            width={line.width}
            height="5"
            rx="2"
            fill={line.fill}
            style={{ animationDelay: `${line.delay}s` }}
          />
        ))}
        <path d="M160 332H248" stroke="#e2e8f0" />
        <rect x="160" y="340" width="40" height="4" rx="2" fill="#cbd5e1" />
        <rect x="222" y="340" width="26" height="4" rx="2" fill="#cbd5e1" />
        <rect x="160" y="350" width="30" height="4" rx="2" fill="#cbd5e1" />
        <rect x="226" y="350" width="22" height="4" rx="2" fill="#cbd5e1" />
        <rect x="158" y="362" width="92" height="18" rx="4" fill="url(#hero-gear-gradient)" />
        <text
          x="204"
          y="375"
          textAnchor="middle"
          className="hero-art__mono"
          fontSize="10"
          fontWeight="600"
          fill="#0f172a"
        >
          € 2,951.20
        </text>
        <rect x="94" y="412" width="60" height="4" rx="2" fill="#e2e8f0" />
        <rect x="166" y="412" width="60" height="4" rx="2" fill="#e2e8f0" />
        <g className="hero-art__scan">
          <rect x="51" y="140" width="218" height="22" fill="url(#hero-scan-gradient)" />
          <rect x="51" y="161" width="218" height="1.5" fill="#2dd4bf" />
        </g>

        <g stroke="#64748b" strokeWidth="1">
          <path d="M50 108V118M270 108V118M50 113H270" />
          <path d="M30 128H40M30 439H40M35 128V439" />
        </g>
        <path d="M50 113l6-3v6zM270 113l-6-3v6zM35 128l-3 6h6zM35 439l-3-6h6z" fill="#64748b" />
        <rect x="132" y="105" width="56" height="16" fill="#fff" />
        <text x="160" y="117" textAnchor="middle" className="hero-art__mono" fontSize="10" fill="#475569">
          210 mm
        </text>
        <g transform="translate(35 284) rotate(-90)">
          <rect x="-28" y="-8" width="56" height="16" fill="#fff" />
          <text x="0" y="4" textAnchor="middle" className="hero-art__mono" fontSize="10" fill="#475569">
            297 mm
          </text>
        </g>
      </g>

      {/* gear specs */}
      <g transform="translate(15 -10)">
        <g stroke="#94a3b8">
          <path d="M318 112L300 62H250" />
          <path d="M452 98L478 62H502" />
          <path d="M392 340L414 382H470" />
        </g>
        <g className="hero-art__mono" fontSize="10" fill="#475569">
          <text x="250" y="56">
            Z=32 · m=5
          </text>
          <text x="478" y="56">
            Z=16
          </text>
          <text x="414" y="396">
            Z=12
          </text>
        </g>
      </g>

      {/* output badge */}
      <g transform="translate(206 446)">
        <rect width="104" height="30" rx="15" fill="#0f172a" />
        <circle cx="17" cy="15" r="4" fill="#10b981">
          {animate && <animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite" />}
        </circle>
        <text x="58" y="19.5" textAnchor="middle" className="hero-art__mono" fontSize="11" fill="#fff">
          PDF · A4
        </text>
      </g>
    </svg>
  );
};

export default HeroIllustration;
