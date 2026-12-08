import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const generateTableHeader = ({ isFirstPage }) => {
  return (
    <thead className="table__header">
      <tr
        className={`table__row table__row--bg_grey ${!isFirstPage ? "table__row--no_border_bottom" : ""}`}
      >
        <th className="table__header__pos">{isFirstPage && "Pos"}</th>
        <th className="table__header__qty">{isFirstPage && "Qty"}</th>
        <th className="table__header__item">{isFirstPage && "Item"}</th>
        <th className="table__header__price">{isFirstPage && "Unit price"}</th>
        <th className="table__header__amount">{isFirstPage && "Amount"}</th>
      </tr>
    </thead>
  );
};

export const generateTableBody = ({
  positions,
  idxRows,
  handlePositionsChange,
  handleRemovePosition
}) => {
  const formatPrice = (e) => {
    const { value } = e.target;
    e.target.value = parseFloat(value).toFixed(2);
  };
  return (
    <>
      <tbody key={"body"}>
        {positions.map((row, idx) => (
          <tr className="table__row" key={idx + idxRows + 1}>
            <td className="table__body__pos">{idx + idxRows + 1}</td>
            <td>
              <input
                type="number"
                name="qty"
                placeholder="#"
                className="table__body__qty__input"
                value={row.qty}
                onChange={(e) => handlePositionsChange(e, idx + idxRows)}
                required
              />
            </td>
            <td className="table__body__qty">
              <input
                type="text"
                name="item"
                className="table__body__item__input"
                placeholder="Description of service or product..."
                value={row.item}
                onChange={(e) => handlePositionsChange(e, idx + idxRows)}
                maxLength="55"
                required
              />
            </td>
            <td className="table__body__price">
              <div className="table__body__price__wrapper">
                <p className="table__body__price__currency">€ </p>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  className="table__body__price__input"
                  placeholder="0.00"
                  value={row.price}
                  onBlur={(e) => formatPrice(e)}
                  onChange={(e) => handlePositionsChange(e, idx + idxRows)}
                  required
                />
              </div>
            </td>
            <td className="table__body__amount">
              <label>€ </label>
              {parseFloat(row.amount).toFixed(2)}
            </td>
            <td className="delete">
              <button
                className="delete__button"
                onClick={(e) => handleRemovePosition(e, idx + idxRows)}
              >
                <FontAwesomeIcon icon={faTrashCan} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
};
