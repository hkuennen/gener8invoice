import { LOGO_GEAR, LOGO_PAGE } from "./Logo";

// Shapes are drawn on a 220 × 110 grid, the size of a DL envelope in mm; the flap is 220 × 64.
const svgProps = { preserveAspectRatio: "none", "aria-hidden": true, focusable: "false" };

/**
 * Envelope for the intro of UnfoldingPage, seen from the back. Its layers go around the
 * folded letter: the back behind it, the pocket (side and bottom flaps) and the closing flap in
 * front of it. Colours, outlines and motion are in App.scss (.envelope).
 */
const Envelope = () => (
  <div className="envelope">
    <div className="envelope__layer envelope__layer--back">
      <svg className="envelope__svg envelope__svg--back" viewBox="0 0 220 110" {...svgProps}>
        {/* Shared by all parts. Stop colours come from App.scss: the editor band's gradient for the
            paper, the logo's for the seal. Offsets match $grad-soft and $grad-accent in _tokens.scss. */}
        <defs>
          <linearGradient id="envelope-paper" x1="0" y1="0.2" x2="1" y2="0.8">
            <stop offset="0" />
            <stop offset="0.3" />
            <stop offset="0.65" />
            <stop offset="1" />
          </linearGradient>
          <linearGradient id="envelope-seal" x1="0" y1="0.2" x2="1" y2="0.8">
            <stop offset="0" />
            <stop offset="0.35" />
            <stop offset="0.7" />
            <stop offset="1" />
          </linearGradient>
        </defs>
        <rect className="envelope__inside" x="0" y="0" width="220" height="110" rx="3" />
      </svg>
    </div>
    <div className="envelope__layer envelope__layer--pocket">
      <svg className="envelope__svg" viewBox="0 0 220 110" {...svgProps}>
        <path className="envelope__side" d="M0 0 L110 60 L220 0 V110 H0 Z" />
        <path className="envelope__bottom" d="M0 110 L110 48 L220 110 Z" />
      </svg>
    </div>
    <div className="envelope__layer envelope__layer--flap">
      <div className="envelope__flap">
        <div className="envelope__flap-face envelope__flap-face--outside">
          <svg className="envelope__svg" viewBox="0 0 220 64" {...svgProps}>
            <path className="envelope__flap-paper" d="M0 0 H220 L121 57 Q110 64 99 57 Z" />
            <circle className="envelope__seal" cx="110" cy="52" r="9" />
            {/* The logo mark pressed into the seal */}
            <g className="envelope__seal-mark" transform="translate(110 52) scale(0.62)">
              <path d={LOGO_GEAR} fillRule="evenodd" />
              <path d={LOGO_PAGE} />
            </g>
          </svg>
        </div>
        {/* Drawn point up: turned over with the open flap, it points away from the crease */}
        <div className="envelope__flap-face envelope__flap-face--inside">
          <svg className="envelope__svg" viewBox="0 0 220 64" {...svgProps}>
            <defs>
              <pattern id="envelope-lining-dots" width="7" height="7" patternUnits="userSpaceOnUse">
                <circle className="envelope__lining-dot" cx="3.5" cy="3.5" r="1.4" />
              </pattern>
            </defs>
            <path className="envelope__lining" d="M0 64 H220 L121 7 Q110 0 99 7 Z" />
            <path
              className="envelope__lining-dots"
              d="M0 64 H220 L121 7 Q110 0 99 7 Z"
              fill="url(#envelope-lining-dots)"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

export default Envelope;
