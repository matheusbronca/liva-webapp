import NextLink from "next/link";
import { cn } from "@/utils/ui";

import type { LinkProps } from "next/link";

type CustomLinkProps = LinkProps & {
  variant?: "primary" | "secondary" | "accent";
  type?: "default" | "button";
  className?: string;
  children?: React.ReactNode;
};

export const Link = ({
  children,
  href,
  className,
  type = "default",
  variant = "primary",
  ...props
}: CustomLinkProps) => {
  const isAccent = variant === "accent";
  const isSecondary = variant === "secondary";
  const isButton = type === "button";

  return (
    <NextLink
      href={href}
      className={cn([
        "transition-colors duration-150",
        !isButton && "font-medium text-sm text-black hover:text-secondary-500",
        isButton &&
        "inline-flex items-center justify-center rounded-sm font-medium uppercase text-sm p-[14px] leading-[120%] border-2 border-black bg-transparent text-black hover:bg-black hover:text-white",
        isAccent && !isButton && "text-secondary-500",
        isSecondary && !isButton && "text-white",
        isButton &&
        isSecondary &&
        "border-white bg-transparent text-white hover:bg-white hover:text-black",
        isButton &&
        isAccent &&
        "bg-secondary-500 text-white hover:bg-secondary-600",
        className,
      ])}
      {...props}
    >
      {children}
    </NextLink>
  );
};
