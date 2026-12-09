import { type ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  varient?: "primary" | "secondary";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
};
function Button({
  children,
  varient = "primary",
  onClick,
  className = "",
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-xl cursor-pointer transition-all duration-300 hover:translate-y-1 ${
        varient === "primary"
          ? "bg-[#003B1B] text-white"
          : "bg-white border border-gray-300 text-black"
      } ${className}`}
    >
      {children}
    </button>
  );
}
export default Button;
