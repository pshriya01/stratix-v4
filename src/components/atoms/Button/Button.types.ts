import { ButtonProps as MuiButtonProps } from "@mui/material/Button";

export interface ButtonProps extends MuiButtonProps {
  label?: string;
}

export type ButtonVariant = "contained" | "outlined" | "text";
export type ButtonColor =
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success";
export type ButtonSize = "small" | "medium" | "large";
