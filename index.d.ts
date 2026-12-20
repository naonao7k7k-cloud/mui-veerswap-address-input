import type { TextFieldProps } from "@mui/material";

export interface CryptoAddressValidationState {
  valid: boolean;
  requiresMemo: boolean;
  network: string;
}

export type CryptoAddressTextFieldProps = TextFieldProps & {
  network: string;
  onValidationChange?: (state: CryptoAddressValidationState) => void;
};

export function CryptoAddressTextField(props: CryptoAddressTextFieldProps): JSX.Element;
export default CryptoAddressTextField;
