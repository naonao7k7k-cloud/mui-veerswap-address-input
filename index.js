const React = require("react");
const { TextField } = require("@mui/material");
const validator = require("veerswap-address-validator");

const validateFn = validator.validateAddress || validator.default?.validateAddress;
const memoFn = validator.requiresMemo || validator.default?.requiresMemo;

function CryptoAddressTextField(props) {
  const { network = "ETH", value = "", onValidationChange, helperText, ...rest } = props;
  const trimmed = String(value || "").trim();
  const valid = !trimmed ? true : (typeof validateFn === "function" ? Boolean(validateFn(trimmed, network)) : false);
  const needsMemo = typeof memoFn === "function" ? Boolean(memoFn(network)) : false;

  React.useEffect(() => {
    if (typeof onValidationChange === "function") {
      onValidationChange({ valid, requiresMemo: needsMemo, network: String(network).toUpperCase() });
    }
  }, [trimmed, valid, needsMemo, network, onValidationChange]);

  const computedHelper =
    helperText !== undefined
      ? helperText
      : !valid
      ? `Invalid ${String(network).toUpperCase()} address format`
      : needsMemo
      ? `${String(network).toUpperCase()} deposits commonly require a Destination Tag / Memo.`
      : "";

  return React.createElement(TextField, {
    ...rest,
    value,
    error: Boolean(trimmed && !valid),
    helperText: computedHelper,
  });
}

module.exports = { CryptoAddressTextField, default: CryptoAddressTextField };
