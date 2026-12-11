/** Section label styled like a detail callout on a technical drawing: a circled letter plus a name. */
const Callout = ({ letter, children }) => (
  <span className="callout">
    <b className="callout__letter" aria-hidden="true">
      {letter}
    </b>
    {children}
  </span>
);

export default Callout;
