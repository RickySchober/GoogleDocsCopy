/* Custom Button component with default styling used accross the application.
   Additional styling can be passed via the className prop and also override default styling.
*/
import React from "react";

import { cn } from "@/lib/utils.js";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
  variant?: "toolbar" | "primary";
}
const baseStyles = "cursor-pointer rounded transition-all";

const variantStyles = {
  default: "",
  toolbar: "text-3xl hover:bg-gray-200 px-3.5 py-1 text-gray-800 rounded-lg",
};
const Button: React.FC<ButtonProps> = ({ className, children, variant = "default", ...props }) => {
  return (
    <button className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </button>
  );
};
export default Button;
