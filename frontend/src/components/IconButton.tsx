/*  Reusable component for buttons using the Google icons font and Tippy for hover tooltips.
    Used for toolbar buttons and action buttons in the document list.
*/
import Tippy from "@tippyjs/react";
import "tippy.js/themes/light.css";
import React from "react";

// Cast Tippy to React component to resolve JSX type issue
const TippyComponent = Tippy as unknown as React.FC<any>;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  hoverText: string;
  onClick?: () => void;
  variant?: "big_circle" | "circle";
}

const Button: React.FC<ButtonProps> = ({ icon, hoverText, onClick, variant, ...props }) => {
  return (
    <TippyComponent
      placement="bottom"
      delay={[350, 0]}
      interactive={false}
      content={
        <div className="relative rounded-md bg-[#202124] px-3.5 py-2 text-[22px] text-white shadow-lg">
          {hoverText}
        </div>
      }
    >
      <button
        className={`${variant === "circle" ? "rounded-full p-2.5 pb-0.5" : "rounded-md px-3 pb-0.5 pt-3.5"} hover:bg-gray-200`}
        type="button"
        onClick={onClick}
        {...props}
      >
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: "36px",
            color: "#202124",
            fontVariationSettings: "'FILL' 0, 'wght' 450",
          }}
        >
          {icon}
        </span>
      </button>
    </TippyComponent>
  );
};
export default Button;
