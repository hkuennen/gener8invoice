import { useRef } from "react";

/**
 * First-page header: title, sender line, recipient and the biller's invoice details.
 * Laid out on the same grid of rows the PDF uses (generate_contact_infos in api/pdf_generation/create.py),
 * including the labels the PDF prints next to the biller's details.
 */
const ContactInfo = ({ infos, handleInfosChange }) => {
  const refDate = useRef();

  return (
    <>
      <h1 className="title">{"Invoice".toUpperCase()}</h1>
      <div className="address">
        <div className="contact_info">
          <div className="sender">
            <p className="sender--underline">
              {infos.biller_name || "Biller Name"}, {infos.biller_street || "Street"},{" "}
              {infos.biller_location || "Postcode and Location"}
            </p>
          </div>
          <input
            type="text"
            name="recipient_name"
            value={infos.recipient_name ?? ""}
            placeholder="Recipient Name"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <input
            type="text"
            name="recipient_street"
            value={infos.recipient_street ?? ""}
            placeholder="Street"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <input
            type="text"
            name="recipient_location"
            value={infos.recipient_location ?? ""}
            placeholder="Postcode and Location"
            onChange={(e) => handleInfosChange(e)}
            required
          />
        </div>
        <div className="invoice_info">
          <span className="address__label">Biller:</span>
          <input
            type="text"
            name="biller_name"
            value={infos.biller_name ?? ""}
            placeholder="Biller Name"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <input
            type="text"
            name="biller_street"
            value={infos.biller_street ?? ""}
            placeholder="Street"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <input
            type="text"
            name="biller_location"
            value={infos.biller_location ?? ""}
            placeholder="Postcode and Location"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <div className="address__gap" aria-hidden="true" />
          <span className="address__label">Date:</span>
          <input
            type={infos.date ? "date" : "text"}
            name="date"
            value={infos.date ?? ""}
            ref={refDate}
            placeholder="Date"
            onFocus={() => {
              refDate.current.type = "date";
            }}
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <span className="address__label">Invoice No.:</span>
          <input
            type="text"
            name="inv_number"
            value={infos.inv_number ?? ""}
            placeholder="Invoice Number"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          {/* Like the PDF, the label only shows once there is a PO number */}
          <span className={`address__label${infos.po_number ? "" : " address__label--empty"}`}>PO number:</span>
          <input
            type="text"
            name="po_number"
            value={infos.po_number ?? ""}
            placeholder="PO Number (optional)"
            onChange={(e) => handleInfosChange(e)}
          />
        </div>
      </div>
    </>
  );
};

export default ContactInfo;
