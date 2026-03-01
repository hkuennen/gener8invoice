const InvoiceSum = ({ subtotal, tax, handleTaxChange }) => {
  return (
    <>
      <table className="table">
        <thead className="table__header">
          <tr className="table__row table__row--bg_grey">
            <th className="table__header__pos"></th>
            <th className="table__header__qty"></th>
            <th className="table__header__item"></th>
            <th className="table__header__price"></th>
            <th className="table__header__amount"></th>
          </tr>
        </thead>
        <tbody className="table__body">
          <tr className="table__row table__row--bg_grey">
            <td>Subtotal</td>
            <td></td>
            <td></td>
            <td></td>
            <td id="subtotal">
              € {isNaN(subtotal) ? (0).toFixed(2) : parseFloat(subtotal).toFixed(2)}
            </td>
          </tr>
          <tr className="distancer" />
          <tr className="table__row">
            <td>Tax</td>
            <td>
              <select name="tax" onChange={(e) => handleTaxChange(e)}>
                <option value="0.19">19 %</option>
                <option value="0.07">7 %</option>
              </select>
            </td>
            <td></td>
            <td></td>
            <td>€ {isNaN(subtotal) ? (0).toFixed(2) : (subtotal * parseFloat(tax)).toFixed(2)}</td>
          </tr>
          <tr className="distancer" />
          <tr className="table__row table__row--bold">
            <td>Total</td>
            <td></td>
            <td></td>
            <td></td>
            <td id="total">
              € {isNaN(subtotal) ? (0).toFixed(2) : (subtotal * (1 + parseFloat(tax))).toFixed(2)}
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default InvoiceSum;
