import { useRef } from "react";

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
          <div>
            <input
              type="text"
              name="recipient_name"
              value={infos.recipient_name ?? ""}
              placeholder="Recipient Name"
              onChange={(e) => handleInfosChange(e)}
              required
            />
            <br />
            <input
              type="text"
              name="recipient_street"
              value={infos.recipient_street ?? ""}
              placeholder="Street"
              onChange={(e) => handleInfosChange(e)}
              required
            />
            <br />
            <input
              type="text"
              name="recipient_location"
              value={infos.recipient_location ?? ""}
              placeholder="Postcode and Location"
              onChange={(e) => handleInfosChange(e)}
              required
            />
          </div>
        </div>
        <div className="invoice_info">
          <input
            type="text"
            name="biller_name"
            value={infos.biller_name ?? ""}
            placeholder="Biller Name"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <br />
          <input
            type="text"
            name="biller_street"
            value={infos.biller_street ?? ""}
            placeholder="Street"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <br />
          <input
            type="text"
            name="biller_location"
            value={infos.biller_location ?? ""}
            placeholder="Postcode and Location"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <br />
          <br />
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
          <br />
          <input
            type="text"
            name="inv_number"
            value={infos.inv_number ?? ""}
            placeholder="Invoice Number"
            onChange={(e) => handleInfosChange(e)}
            required
          />
          <br />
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
