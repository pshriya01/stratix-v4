import MuiButton, { ButtonProps as MuiButtonProps } from "@mui/material/Button";

export interface ButtonProps extends MuiButtonProps {
  label?: string;
}

export default function Button({ label, children, ...props }: ButtonProps) {
  return (
    <MuiButton variant="contained" color="primary" {...props}>
      {label ?? children}
    </MuiButton>
  );
}
