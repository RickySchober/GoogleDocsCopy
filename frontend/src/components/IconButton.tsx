import Tippy from "@tippyjs/react";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  hoverText: string;
  onClick?: () => void;
  variant?: "big_circle" | "circle";
}

const Button: React.FC<ButtonProps> = ({ icon, hoverText, onClick, variant, ...props }) => {
  return (
    <Tippy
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
    </Tippy>
  );
};
export default Button;
