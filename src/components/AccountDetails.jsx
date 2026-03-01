const AccountDetails = ({ infos, handleInfosChange }) => {
  return (
    <>
      <div className="account_details">
        <div className="account_holder">
          <input
            type="text"
            name="acc_holder"
            value={infos.acc_holder ?? ""}
            placeholder="Account holder (optional)"
            size="50"
            onChange={(e) => handleInfosChange(e)}
          />
          <br />
          <input
            type="text"
            name="bank_name"
            value={infos.bank_name ?? ""}
            placeholder="Bank name (optional)"
            size="50"
            onChange={(e) => handleInfosChange(e)}
          />
          <br />
        </div>
        <div className="account_number">
          <input
            type="text"
            name="iban"
            value={infos.iban ?? ""}
            placeholder="IBAN (optional)"
            size="50"
            onChange={(e) => handleInfosChange(e)}
          />
          <br />
          <input
            type="text"
            name="bic"
            value={infos.bic ?? ""}
            placeholder="BIC (optional)"
            size="50"
            onChange={(e) => handleInfosChange(e)}
          />
          <br />
        </div>
      </div>
    </>
  );
};

export default AccountDetails;
