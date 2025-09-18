import Image from "next/image";
import logoImg from "@/assets/images/logo.png";
import logoMonoImg from "@/assets/images/logo_mono.png";

import type { ImageProps } from "next/image";

export const Logo = ({
  alt,
  width,
  variant = "default",
  ...rest
}: Omit<ImageProps, "src" | "alt"> & {
  alt?: string;
  variant?: "default" | "mono";
}) => {
  return (
    <Image
      src={variant === "default" ? logoImg : logoMonoImg}
      alt={alt ?? "Liva"}
      width={Number.isNaN(Number(width)) ? 108 : Number(width)}
      {...rest}
    />
  );
};
