import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "../utils/gears";
import Envelope from "./Envelope";

const PANELS = ["top", "middle", "bottom"];

// The envelope comes in once the top of the page is this far down the viewport (fraction of its height)
const TRIGGER = 0.55;

// Size of the envelope and the folded letter during the intro; the letter grows to full size as it
// moves to the middle of the page
const INTRO_SCALE = 0.7;

// Gap between the folded letter and the bottom of the viewport while it waits for the page
const PIN_MARGIN = 40;

// Scrolling this far (fraction of the viewport height) after the letter has reached the middle of
// the page unfolds it: first the top third, then the bottom third
const UNFOLD_LENGTH = 0.5;
const OPEN_TOP = [0, 0.45];
const OPEN_BOTTOM = [0.5, 1];

// If the page was scrolled during the intro, the letter catches up by this share of the way per frame
const CATCH_UP = 0.2;

const INTRO_END = "fold-intro-letter"; // keyframes of the letter in App.scss; ends the intro
const INTRO_FALLBACK_MS = 4000; // in case animationend never arrives

const clamp01 = (x) => Math.min(Math.max(x, 0), 1);
const segment = (progress, [from, to]) => clamp01((progress - from) / (to - from));
const smoothstep = (t) => t * t * (3 - 2 * t);
// Light on a flap is lowest when it stands edge-on, halfway through its turn
const shade = (t) => Math.sin(Math.PI * t);

// The copies must not take focus; set the attribute directly so it works across React versions
const makeInert = (el) => el?.setAttribute("inert", "");

/**
 * Where the folded letter is, for the page's current position in the viewport.
 *
 * The letter's place on the page is the middle third (its "slot"). Until the slot has scrolled up to
 * the letter's resting spot on screen (the "pin"), the letter is lifted to stay at the pin, so it
 * holds still while the page slides up underneath it. The pin is centred in the viewport when there
 * is room; on short viewports it is as low as fits, so the top third has room to open above it.
 */
const measure = (page) => {
  const rect = page.getBoundingClientRect();
  const vh = window.innerHeight;
  const third = rect.height / 3;
  const pin = Math.max(vh / 2 - third / 2, Math.min(vh - third - PIN_MARGIN, third + PIN_MARGIN));
  const slot = rect.top + third;
  // Above the trigger point the letter stops holding still and leaves with the page
  const slotAtTrigger = TRIGGER * vh + third;
  return {
    triggered: rect.top <= TRIGGER * vh,
    lift: Math.min(Math.max(pin - slot, pin - slotAtTrigger), 0),
    // How far the letter has come from the trigger point to the middle of the page
    settle: slotAtTrigger > pin ? clamp01((slotAtTrigger - slot) / (slotAtTrigger - pin)) : 1,
    unfold: (pin - slot) / (UNFOLD_LENGTH * vh)
  };
};

/**
 * An A4 page that arrives as a letter and unfolds as it is scrolled into view.
 *
 * waiting: nothing shows until the top of the page is a little below the middle of the viewport.
 * intro: an envelope flies in from the upper left, growing to 70% of full size, opens and
 *   drops away, leaving the letter, folded in three.
 * folded: the letter holds still while the page scrolls up to it, growing to full size until it
 *   sits on the middle of the page. Further scrolling unfolds it: the top third opens upwards, then
 *   the bottom third downwards. Scrolling back up folds it again.
 * open: once fully unfolded it stays open, and the page is the real, editable one.
 *
 * A page full of inputs can't be cut into three moving pieces, so until it is open the real page
 * keeps its place but is hidden, and three inert copies of it, each cropped to one third, do the
 * folding on top. Later pages and everything else after this page in .invoice stay hidden until
 * then (see App.scss).
 */
const UnfoldingPage = ({ animate, children }) => {
  const pageRef = useRef(null);
  const foldRef = useRef(null);
  const shownRef = useRef({ settle: 0, unfold: 0 }); // progress currently drawn, each 0 to 1
  const [phase, setPhase] = useState(() => (!animate || prefersReducedMotion() ? "open" : "waiting"));

  // Layout effect, so the first frame of each phase is already drawn right
  useLayoutEffect(() => {
    if (phase === "open") return undefined;
    let frame = null;
    let catchingUp = true;

    const setVars = (vars) =>
      Object.entries(vars).forEach(([name, value]) => foldRef.current.style.setProperty(name, value));

    const tick = () => {
      frame = null;
      const { triggered, lift, settle, unfold } = measure(pageRef.current);

      if (phase === "waiting") {
        // Scrolled (or jumped) past the whole thing: just show the page
        if (unfold >= 1) setPhase("open");
        else if (triggered) setPhase("intro");
        return;
      }

      setVars({ "--fold-lift": `${lift.toFixed(1)}px` });
      if (phase !== "folded") {
        setVars({ "--fold-scale": INTRO_SCALE });
        return;
      }

      const target = { settle, unfold: clamp01(unfold) };
      let shown = target;
      if (catchingUp) {
        const prev = shownRef.current;
        shown = {
          settle: prev.settle + (target.settle - prev.settle) * CATCH_UP,
          unfold: prev.unfold + (target.unfold - prev.unfold) * CATCH_UP
        };
        if (Math.abs(target.settle - shown.settle) < 0.001 && Math.abs(target.unfold - shown.unfold) < 0.001) {
          shown = target;
          catchingUp = false;
        }
      }
      shownRef.current = shown;
      // A little short of 1, so stopping right at the end counts too
      if (shown.unfold >= 0.999) {
        setPhase("open");
        return;
      }
      const grow = smoothstep(shown.settle);
      const top = segment(shown.unfold, OPEN_TOP);
      const bottom = segment(shown.unfold, OPEN_BOTTOM);
      setVars({
        "--fold-scale": (INTRO_SCALE + (1 - INTRO_SCALE) * grow).toFixed(4),
        "--fold-top": smoothstep(top).toFixed(4),
        "--fold-bottom": smoothstep(bottom).toFixed(4),
        "--fold-top-shade": shade(top).toFixed(4),
        "--fold-bottom-shade": shade(bottom).toFixed(4)
      });
      if (catchingUp) frame = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "intro") return undefined;
    const timer = setTimeout(() => setPhase("folded"), INTRO_FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const handleAnimationEnd = (e) => {
    if (e.animationName === INTRO_END) setPhase("folded");
  };

  const showFold = phase === "intro" || phase === "folded";

  return (
    <div ref={pageRef} className={`page${phase === "open" ? "" : " page--folded"}`}>
      {children}
      {showFold && (
        <div
          className={`fold${phase === "intro" ? " fold--intro" : ""}`}
          aria-hidden="true"
          onAnimationEnd={handleAnimationEnd}
          ref={(el) => {
            foldRef.current = el;
            makeInert(el);
          }}
        >
          {/* The envelope's layers go around the letter: back behind it, pocket and flap in front */}
          {phase === "intro" && <Envelope />}
          <div className="fold__letter">
            <div className="fold__shadow" />
            {PANELS.map((panel) => (
              <div key={panel} className={`fold__panel fold__panel--${panel}`}>
                <div className="fold__face fold__face--front">
                  <div className="page fold__page">{children}</div>
                </div>
                <div className="fold__face fold__face--back" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UnfoldingPage;
