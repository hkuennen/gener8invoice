import { Fragment } from "react";

import { MAX_ROWS_FIRST_PAGE_WITH_TOTALS, MAX_ROWS_OTHER_PAGES_WITH_TOTALS } from "../utils/constants";
import { PositionsBody, PositionsHeader } from "./Positions";

/**
 * Renders the invoice as A4 pages. The last page gets the add button and the totals;
 * if the totals don't fit below its positions, they move to an extra page of their own.
 */
const InvoicePages = ({
  pages,
  handleAddPosition,
  handlePositionsChange,
  handleRemovePosition,
  contactInfo,
  totals,
  accountDetails
}) => (
  <>
    {pages.map(({ positions, startIndex }, index) => {
      const isFirstPage = index === 0;
      const isLastPage = index === pages.length - 1;
      const maxRowsWithTotals = isFirstPage ? MAX_ROWS_FIRST_PAGE_WITH_TOTALS : MAX_ROWS_OTHER_PAGES_WITH_TOTALS;
      const totalsFit = positions.length <= maxRowsWithTotals;

      return (
        <Fragment key={index}>
          <div className="page">
            {isFirstPage && (
              <>
                {contactInfo}
                <br />
              </>
            )}
            <div className="positions" role="table">
              <PositionsHeader isFirstPage={isFirstPage} />
              <PositionsBody
                positions={positions}
                startIndex={startIndex}
                handlePositionsChange={handlePositionsChange}
                handleRemovePosition={handleRemovePosition}
              />
            </div>
            {isLastPage && (
              <button className="add" onClick={handleAddPosition}>
                +
              </button>
            )}
            {isLastPage && totalsFit && totals}
            {accountDetails}
          </div>
          {isLastPage && !totalsFit && (
            <div className="page">
              {totals}
              {accountDetails}
            </div>
          )}
        </Fragment>
      );
    })}
  </>
);

export default InvoicePages;
