import cn from "@/utils/cn";
import React, { ReactNode } from "react";

const TextSm = ({
  children,
  className,
  responsive = false,
}: {
  children: ReactNode;
  className?: string;
  responsive?: boolean;
}) => {
  return (
    <p
      className={cn(
        "text-sm font-normal leading-4",
        responsive && "",
        className
      )}
    >
      {children}
    </p>
  );
};

export default TextSm;
