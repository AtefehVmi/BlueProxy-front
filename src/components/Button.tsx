import Link, { LinkProps } from "next/link";
import React from "react";
import Loader from "./Loader";
import { UrlObject } from "url";
import cn from "@/utils/cn";
import Image from "next/image";

type Url = string | UrlObject;

type CustomProps = {
  variant?: "primary" | "secondary";
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  Icon?: string;
  children?: React.ReactNode;
  RightIcon?: string;
};

// Define the props for the anchor tag
type AnchorProps = CustomProps & Omit<LinkProps, keyof CustomProps | "href">;

// Define the props for the button tag
type ButtonProps = CustomProps &
  Omit<React.ComponentProps<"button">, keyof CustomProps>;

// Define the conditional props type
type PropsType =
  | ({ href: Url } & AnchorProps) // If href is provided, only AnchorProps are allowed
  | ({ href?: undefined } & ButtonProps); // If href is undefined, only ButtonProps are allowed

const Button = ({
  href,
  variant = "primary",
  className,
  Icon,
  RightIcon,
  children,
  loading,
  disabled,
  ...props
}: PropsType) => {
  const baseStyle =
    "flex items-center justify-center gap-2.5 text-center px-3.5 text-sm leading-4 font-medium disabled:cursor-not-allowed";

  const variantStyle = cn(
    variant === "primary" &&
      "bg-deepBlue dark:bg-primary-dark dark:shadow-button-secondary text-white py-2.5 rounded-md hover:opacity-80 disabled:opacity-80 shadow-button",
    variant === "secondary" &&
      "bg-button-gradient dark:bg-dark-200 dark:bg-none dark:shadow-dark-button text-grey4 dark:text-white py-2.5 hover:opacity-80 rounded-md shadow-button-secondary"
  );

  const isDisabled = loading || disabled;

  const renderIcon = (src: string | undefined) =>
    src ? <Image src={src} alt="icon" /> : null;

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseStyle, variantStyle, className)}
        {...(props as AnchorProps)}
      >
        {renderIcon(Icon)}
        {children}
        {renderIcon(RightIcon)}
      </Link>
    );
  }

  return (
    <button
      className={cn(baseStyle, variantStyle, className)}
      disabled={isDisabled}
      {...(props as ButtonProps)}
    >
      {renderIcon(Icon)}
      {children}
      {renderIcon(RightIcon)}
      {loading && <Loader />}
    </button>
  );
};

export default Button;
