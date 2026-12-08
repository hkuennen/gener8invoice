import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const PositionsHeader = ({ isFirstPage }) => {
  return (
    <div className="positions__header" role="rowgroup">
      <div className="positions__row positions__row--header" role="row">
        <div className="positions__heading" role="columnheader">
          {isFirstPage && "Pos"}
        </div>
        <div className="positions__heading" role="columnheader">
          {isFirstPage && "Qty"}
        </div>
        <div className="positions__heading" role="columnheader">
          {isFirstPage && "Item"}
        </div>
        <div className="positions__heading" role="columnheader">
          {isFirstPage && "Unit price"}
        </div>
        <div className="positions__heading" role="columnheader">
          {isFirstPage && "Amount"}
        </div>
      </div>
    </div>
  );
};

export const PositionsBody = ({ positions, startIndex, handlePositionsChange, handleRemovePosition }) => {
  const formatPrice = (e) => {
    const { value } = e.target;
    e.target.value = parseFloat(value).toFixed(2);
  };
  return (
    <div className="positions__body" role="rowgroup">
      {positions.map((row, idx) => (
        <div className="positions__row" role="row" key={startIndex + idx + 1}>
          <div className="positions__cell positions__cell--pos" role="cell">
            {startIndex + idx + 1}
          </div>
          <div className="positions__cell" role="cell">
            <input
              type="number"
              name="qty"
              placeholder="#"
              className="positions__input"
              value={row.qty}
              onChange={(e) => handlePositionsChange(e, startIndex + idx)}
              required
            />
          </div>
          <div className="positions__cell" role="cell">
            <input
              type="text"
              name="item"
              className="positions__input"
              placeholder="Description of service or product..."
              value={row.item}
              onChange={(e) => handlePositionsChange(e, startIndex + idx)}
              maxLength="55"
              required
            />
          </div>
          <div className="positions__cell" role="cell">
            <div className="positions__price">
              <p className="positions__currency">€ </p>
              <input
                type="number"
                step="0.01"
                name="price"
                className="positions__input positions__input--price"
                placeholder="0.00"
                value={row.price}
                onBlur={(e) => formatPrice(e)}
                onChange={(e) => handlePositionsChange(e, startIndex + idx)}
                required
              />
            </div>
          </div>
          <div className="positions__cell positions__cell--amount" role="cell">
            <label>€ </label>
            {parseFloat(row.amount).toFixed(2)}
          </div>
          <div className="positions__cell" role="cell">
            <button className="positions__delete" onClick={(e) => handleRemovePosition(e, startIndex + idx)}>
              <FontAwesomeIcon icon={faTrashCan} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
