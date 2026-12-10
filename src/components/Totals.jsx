const COMMON_TAX_RATES = ["0", "7", "19"];

const Totals = ({ subtotal, tax, handleTaxChange }) => {
  // An empty input counts as 0 % until a rate is entered
  const taxRate = (parseFloat(tax) || 0) / 100;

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
          <div className="tax-rate">
            <input
              type="number"
              className="tax-rate__input"
              name="tax"
              aria-label="Tax rate in percent"
              min="0"
              max="100"
              step="0.01"
              value={tax}
              onChange={(e) => handleTaxChange(e)}
              required
            />
            <span aria-hidden="true">%</span>
            {/* Shortcut for common rates; stays blank so every choice triggers onChange */}
            <select
              className="tax-rate__presets"
              aria-label="Common tax rates"
              value=""
              onChange={(e) => handleTaxChange(e)}
            >
              <option value="" disabled hidden></option>
              {COMMON_TAX_RATES.map((rate) => (
                <option key={rate} value={rate}>
                  {rate} %
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="totals__amount" role="cell">
          € {isNaN(subtotal) ? (0).toFixed(2) : (subtotal * taxRate).toFixed(2)}
        </div>
      </div>
      <div className="totals__spacer" aria-hidden="true" />
      <div className="totals__row totals__row--total" role="row">
        <div role="cell">Total</div>
        <div className="totals__amount totals__amount--total" role="cell">
          € {isNaN(subtotal) ? (0).toFixed(2) : (subtotal * (1 + taxRate)).toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default Totals;
