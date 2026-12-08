const Totals = ({ subtotal, tax, handleTaxChange }) => {
  return (
    <div className="totals" role="table">
      <div className="totals__rule" aria-hidden="true" />
      <div className="totals__row totals__row--subtotal" role="row">
        <div role="cell">Subtotal</div>
        <div className="totals__amount totals__amount--subtotal" role="cell">
          € {isNaN(subtotal) ? (0).toFixed(2) : parseFloat(subtotal).toFixed(2)}
        </div>
      </div>
      <div className="totals__spacer" aria-hidden="true" />
      <div className="totals__row" role="row">
        <div className="totals__label" role="cell">
          Tax
          <select name="tax" aria-label="Tax rate" onChange={(e) => handleTaxChange(e)}>
            <option value="0.19">19 %</option>
            <option value="0.07">7 %</option>
          </select>
        </div>
        <div className="totals__amount" role="cell">
          € {isNaN(subtotal) ? (0).toFixed(2) : (subtotal * parseFloat(tax)).toFixed(2)}
        </div>
      </div>
      <div className="totals__spacer" aria-hidden="true" />
      <div className="totals__row totals__row--total" role="row">
        <div role="cell">Total</div>
        <div className="totals__amount totals__amount--total" role="cell">
          € {isNaN(subtotal) ? (0).toFixed(2) : (subtotal * (1 + parseFloat(tax))).toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default Totals;
