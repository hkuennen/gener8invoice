import Callout from "./Callout";

// Small static previews of the editor; decorative, so hidden from assistive technology
const DetailsPreview = () => (
  <>
    <span className="preview-field preview-field--focus">Kunstmann &amp; Co. KG</span>
    <span className="preview-field">Lindenallee 4</span>
    <span className="preview-field preview-field--empty">Postcode and Location</span>
  </>
);

const PositionsPreview = () => (
  <>
    <div className="preview-row">
      <span className="preview-row__qty">1 ×</span>
      <span>Brand identity workshop</span>
      <span className="preview-row__amount">€ 1,250.00</span>
    </div>
    <div className="preview-row">
      <span className="preview-row__qty">6 ×</span>
      <span>Website mockups</span>
      <span className="preview-row__amount">€ 450.00</span>
    </div>
    <span className="add add--preview">+ Add position</span>
  </>
);

const DownloadPreview = () => (
  <>
    <div className="preview-file">
      <svg width="30" height="38" viewBox="0 0 30 38" fill="none" strokeLinejoin="round">
        <path
          d="M2 3a2 2 0 0 1 2-2h15l9 9v25a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
          fill="#fff"
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        <path d="M19 1v9h9" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="6" y="19" width="18" height="9" rx="1.5" fill="#d1fae5" />
        <text
          x="15"
          y="26"
          textAnchor="middle"
          className="hero-art__mono"
          fontSize="6.5"
          fontWeight="600"
          fill="#065f46"
        >
          PDF
        </text>
      </svg>
      <div>
        <div className="preview-file__name">Invoice No. RE-2026-0142.pdf</div>
        <div className="preview-file__meta">1 page · A4</div>
      </div>
    </div>
    <div className="preview-file__done">✓ Saved to Downloads</div>
  </>
);

const STEPS = [
  {
    title: "Fill in the details",
    text: "Your address, your customer's address, the invoice number and the date. You type them straight onto the page.",
    Preview: DetailsPreview
  },
  {
    title: "Add your line items",
    text: "Quantity times unit price is worked out as you type. When a page is full, the next one starts on its own.",
    Preview: PositionsPreview
  },
  {
    title: "Download the PDF",
    text: "It matches the page on screen and lands in your downloads folder, ready to send.",
    Preview: DownloadPreview
  }
];

const HowItWorks = () => (
  <section className="how" id="how-it-works" aria-labelledby="how-it-works-title">
    <div className="container">
      <Callout letter="A">How it works</Callout>
      <h2 className="section-title" id="how-it-works-title">
        Three steps from empty page to PDF
      </h2>
      <p className="how__intro">
        There are no templates to pick and no account to create. The page on screen is the page in your PDF.
      </p>
      <ol className="steps">
        {STEPS.map(({ title, text, Preview }, idx) => (
          <li className="step" key={title}>
            <div className="step__node" aria-hidden="true">
              <span className="step__number">{idx + 1}</span>
            </div>
            <div className="step__preview" aria-hidden="true">
              <Preview />
            </div>
            <h3 className="step__title">{title}</h3>
            <p className="step__text">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
