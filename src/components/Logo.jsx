import { circlePath, prefersReducedMotion, teethPath } from "../utils/gears";

// Drawn around 0 0 on a 24 × 24 grid; also on the envelope's seal (Envelope.jsx)
export const LOGO_GEAR = teethPath(10, 7.2, 10) + circlePath(4.2);
export const LOGO_PAGE = "M-2.2 -3h3.1l1.3 1.3V3h-4.4z";

const Logo = () => (
  <a className="logo" href="#top">
    <span className="logo__mark" aria-hidden="true">
      <svg width="22" height="22" viewBox="-12 -12 24 24">
        <g>
          <path d={LOGO_GEAR} fill="#fff" fillRule="evenodd" />
          {!prefersReducedMotion() && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="360 0 0"
              dur="12s"
              repeatCount="indefinite"
            />
          )}
        </g>
        <path d={LOGO_PAGE} fill="#fff" />
      </svg>
    </span>
    <span>
      gener<b className="logo__accent">8</b>invoice
    </span>
  </a>
);

export default Logo;
