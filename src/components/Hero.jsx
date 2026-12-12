import HeroIllustration from "./HeroIllustration";

const ZONE_NUMBERS = ["1", "2", "3", "4", "5", "6"];
const ZONE_LETTERS = ["A", "B", "C", "D"];

// Facts about the app, laid out like the title block of a technical drawing
const TITLE_BLOCK = [
  { label: "Title", value: "gener8invoice", isTitle: true },
  { label: "Format", value: "A4 · 210 × 297 mm" },
  { label: "Scale", value: "1 : 1" },
  { label: "Sheet", value: "1 / 1" },
  { label: "Runs in", value: "Web · Desktop · Offline" },
  { label: "Output", value: "PDF" },
  { label: "Source", value: "Open" },
  { label: "Price", value: "Free" }
];

const Zones = ({ side, labels }) => (
  <div className={`zones zones--${side}`} aria-hidden="true">
    {labels.map((label) => (
      <span key={label}>{label}</span>
    ))}
  </div>
);

/**
 * Landing hero, drawn as a sheet of an engineering drawing: frame with zone markers,
 * headline and illustration, and a title block in the bottom-right corner.
 */
const Hero = ({ onTrySample }) => (
  <header className="hero">
    <div className="container">
      <div className="hero__sheet">
        <Zones side="top" labels={ZONE_NUMBERS} />
        <Zones side="bottom" labels={ZONE_NUMBERS} />
        <Zones side="left" labels={ZONE_LETTERS} />
        <Zones side="right" labels={ZONE_LETTERS} />

        <div className="hero__grid">
          <div>
            <h1 className="hero__title">
              Type your invoice on a real{" "}
              <span className="hero__dim" data-dim="210 mm">
                A4 page.
              </span>
            </h1>
            <p className="hero__lead">
              <strong>gener8invoice</strong> is a free invoice editor that works like a sheet of paper. You click on the
              page, type your details and line items, and download a PDF that looks exactly like what you see. Totals
              and tax add up as you type, and a new page starts when one is full.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#editor">
                Create invoice <span aria-hidden="true">↓</span>
              </a>
              <button type="button" className="btn btn--ghost" onClick={onTrySample}>
                Try with sample data
              </button>
            </div>
          </div>
          <div className="hero__art">
            <HeroIllustration />
          </div>
        </div>

        <dl className="title-block">
          {TITLE_BLOCK.map(({ label, value, isTitle }) => (
            <div key={label} className={`title-block__cell${isTitle ? " title-block__cell--title" : ""}`}>
              <dt className="title-block__label">{label}</dt>
              <dd className="title-block__value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </header>
);

export default Hero;
