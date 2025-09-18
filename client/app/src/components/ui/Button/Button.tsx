import { cn } from "@/utils/ui";
import type { FC, PropsWithChildren, ButtonHTMLAttributes } from "react";

export const Button: FC<
  PropsWithChildren & {
    className?: string;
    variant?: "primary" | "secondary" | "accent";
  } & ButtonHTMLAttributes<HTMLButtonElement>
> = ({ children, variant = "neutral", className, ...props }) => {
  const isAccent = variant === "accent";
  const isSecondary = variant === "secondary";

  return (
    <button
      className={cn([
        "transition-colors duration-150",
        "p-[14px] font-medium uppercase cursor-pointer rounded-sm border-2 border-black text-black hover:text-white hover:bg-black",
        isAccent &&
        "bg-secondary-500 text-white   border-secondary-500 hover:bg-secondary-400",
        isSecondary &&
        "bg-transparent text-white border-white hover:bg-white hover:text-black",
        className,
      ])}
      {...props}
    >
      {children}
    </button>
  );
};
