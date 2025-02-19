import React, { ReactNode, HTMLAttributes } from "react";
import cn from "@/utils/cn";

type TextXsProps = {
  children: ReactNode;
  className?: string;
  responsive?: boolean;
} & HTMLAttributes<HTMLParagraphElement>;

const TextXs = ({
  children,
  className,
  responsive = false,
  ...props
}: TextXsProps) => {
  const baseStyle = "text-xs font-normal";
  const responsiveStyle = responsive ? "sm:text-sm md:text-base" : "";

  return (
    <p className={cn(baseStyle, responsiveStyle, className)} {...props}>
      {children}
    </p>
  );
};

export default TextXs;
