import { TextFieldProps } from "@mui/material/TextField";

export interface InputProps extends Omit<TextFieldProps, "label"> {
  label: string;
}

export type InputVariant = "outlined" | "filled" | "standard";
export type InputType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url";
