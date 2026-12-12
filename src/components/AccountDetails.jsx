import { Fragment } from "react";

// Two groups, as in the PDF (generate_account_details in api/pdf_generation/create.py)
const ACCOUNT_FIELDS = [
  [
    { name: "acc_holder", label: "Account holder:", placeholder: "Account holder (optional)" },
    { name: "bank_name", label: "Bank name:", placeholder: "Bank name (optional)" }
  ],
  [
    { name: "iban", label: "IBAN:", placeholder: "IBAN (optional)" },
    { name: "bic", label: "BIC:", placeholder: "BIC (optional)" }
  ]
];

const AccountDetails = ({ infos, handleInfosChange }) => {
  return (
    <div className="account_details">
      {ACCOUNT_FIELDS.map((group) => (
        <div className="account_details__group" key={group[0].name}>
          {group.map(({ name, label, placeholder }) => (
            <Fragment key={name}>
              {/* The PDF prints a label only next to a filled-in value */}
              <span className={`account_details__label${infos[name] ? "" : " account_details__label--empty"}`}>
                {label}
              </span>
              <input
                type="text"
                name={name}
                value={infos[name] ?? ""}
                placeholder={placeholder}
                onChange={(e) => handleInfosChange(e)}
              />
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
};

export default AccountDetails;
