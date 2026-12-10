import { useEffect, useState } from "react";

import AccountDetails from "./components/AccountDetails";
import ContactInfo from "./components/ContactInfo";
import Totals from "./components/Totals";
import InvoicePages from "./components/InvoicePages";

import "./App.scss";
import PositionManager from "./utils/PositionManager";
import {
  MAX_ROWS_FIRST_PAGE,
  MAX_ROWS_FIRST_PAGE_WITH_TOTALS,
  MAX_ROWS_OTHER_PAGES,
  MAX_ROWS_OTHER_PAGES_WITH_TOTALS
} from "./utils/constants";
import sendPostRequestAndDownloadFile from "./utils/postRequest";
import generateSampleData from "./utils/sampleData";

/**
 * Main application component for generating invoices.
 * Handles state management, form submission, and rendering of child components.
 */
const App = () => {
  const [infos, setInfos] = useState({});
  const [positions, setPositions] = useState([
    {
      pos: "",
      qty: "",
      item: "",
      price: "",
      amount: parseFloat(0).toFixed(2)
    }
  ]);
  const [pages, setPages] = useState([{ positions, startIndex: 0 }]);
  const [subtotal, setSubtotal] = useState(0);
  // Tax rate in percent, kept as a string so the input can be edited freely
  const [tax, setTax] = useState("19");

  const formatIban = (value) => {
    const rawIban = value.replace(/\W/gi, "");
    return rawIban.replace(/(.{4})/g, "$1 ").trim();
  };

  const handleInfosChange = (e) => {
    const name = e.target.name;
    let value = e.target.value;

    if (name === "iban") {
      value = formatIban(value);
    }
    setInfos((values) => ({ ...values, [name]: value }));
  };

  const handlePositionsChange = (e, idx) => {
    const { name, value } = e.target;
    const manager = new PositionManager(positions);
    const newPosition = manager.calcNewPosition({ idx, name, value });
    setPositions(newPosition);
  };

  const handleTaxChange = (e) => {
    e.preventDefault();
    setTax(e.target.value);
  };

  const handleAddPosition = (e) => {
    e.preventDefault();
    const row = {
      pos: "",
      qty: "",
      item: "",
      price: "",
      amount: parseFloat(0).toFixed(2)
    };
    setPositions((rows) => [...rows, row]);
  };

  const handleRemovePosition = (e, idx) => {
    e.preventDefault();
    const rows = [...positions];
    rows.splice(idx, 1);
    setPositions(() => rows);
  };

  const handleFillSampleData = () => {
    const sample = generateSampleData();
    setInfos(sample.infos);
    setPositions(sample.positions);
    setTax(sample.tax);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const taxRate = Number(tax) / 100;
    const values = {
      infos,
      positions,
      maxPositionsPerPage: {
        // Keys are part of the API contract with the PDF backend
        firstPageBeforePagination: MAX_ROWS_FIRST_PAGE_WITH_TOTALS,
        firstPageAfterPagination: MAX_ROWS_FIRST_PAGE,
        otherPagesBeforePagination: MAX_ROWS_OTHER_PAGES_WITH_TOTALS,
        otherPagesAfterPagination: MAX_ROWS_OTHER_PAGES
      },
      tax: Number(tax),
      amount: {
        subtotal,
        tax: (subtotal * taxRate).toFixed(2) * 1,
        total: (subtotal * (1 + taxRate)).toFixed(2) * 1
      }
    };
    sendPostRequestAndDownloadFile(values);
  };

  useEffect(() => {
    const manager = new PositionManager(positions);
    const subtotal = manager.calcSubtotal(positions);
    setSubtotal(() => subtotal);
    setPages(manager.paginate());
  }, [positions]);

  useEffect(() => {
    const initializeCSRF = async () => {
      await fetch("/api/csrf/", {
        method: "GET",
        credentials: "include"
      });
    };

    initializeCSRF();
  }, []);

  const invoicePages = (
    <InvoicePages
      pages={pages}
      handleAddPosition={handleAddPosition}
      handlePositionsChange={handlePositionsChange}
      handleRemovePosition={handleRemovePosition}
      contactInfo={<ContactInfo infos={infos} handleInfosChange={handleInfosChange} />}
      totals={<Totals subtotal={subtotal} tax={tax} handleTaxChange={handleTaxChange} />}
      accountDetails={<AccountDetails infos={infos} handleInfosChange={handleInfosChange} />}
    />
  );

  return (
    <div className="app">
      <header className="header"></header>
      <form onSubmit={handleSubmit}>
        <div className="invoice">
          {invoicePages}
          <div className="submit">
            <button type="button" className="submit__button submit__button--secondary" onClick={handleFillSampleData}>
              Fill with sample data
            </button>
            <input type="submit" className="submit__button" value="Download PDF" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default App;
