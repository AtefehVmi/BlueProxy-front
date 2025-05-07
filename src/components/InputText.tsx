"use client";

import React, { Ref, useState, useRef } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import cn from "@/utils/cn";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  error?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  label?: string;
  labelTextNextToLabel?: string;
  description?: string | React.ReactNode;
  allocateSpaceForDescription?: boolean;
  labelAdorment?: React.ReactNode;
  startAdornmentClassName?: string;
  paddingY?: string;
  searchBar?: boolean;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const InputText = (props: InputTextProps) => {
  const {
    className,
    disabled,
    fullWidth,
    error,
    label,
    labelTextNextToLabel,
    description,
    startAdornment,
    endAdornment,
    labelAdorment,
    allocateSpaceForDescription = false,
    onFocus,
    onBlur,
    startAdornmentClassName,
    paddingY = "py-6", // Default to py-4
    searchBar = false,
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);
  const startAdornmentRef = useRef<HTMLSpanElement | null>(null);

  const handleFocusChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(true);
    onFocus?.(event);
  };

  const handleBlurChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(false);
    onBlur?.(event);
  };

  const classes = {
    root: cn(
      "w-full flex flex-col gap-2",
      fullWidth && "w-full",
      focus ? "text-foreground" : "text-grey",
      className
    ),
    label: cn(
      "text-xl font-medium text-black dark:text-white",
      error ? "text-red2" : ""
    ),
    description: cn(
      "text-sm font-normal",
      error && "text-red2",
      description ? "visible" : "invisible"
    ),
    inputWrapper: cn(
      "relative flex items-center rounded-lg gap-3 shadow-search-input dark:bg-dark-200 dark:shadow-none",
      searchBar
        ? "border-none border-0 shadow-none bg-white p-0 dark:bg-dark-200"
        : paddingY,
      "border border-solid border-borderGrey dark:border-border-dark-300",
      focus ? "border-lightBlue dark:border-lightBlue" : "border-borderGrey",
      error ? "border-red2 dark:border-red2 shadow-error dark:shadow-error" : ""
    ),
    input: cn(
      "px-2.5 w-full h-full font-medium text-sm leading-4 rounded-sm focus:outline-none bg-white dark:bg-dark-200 text-foreground",
      startAdornmentClassName,
      endAdornment && "pr-6",
      startAdornment && "pl-0"
    ),
    searchInput: cn(
      "w-full h-full pr-3 py-2.5 rounded-md bg-grey2 dark:bg-dark-200 text-base leading-4 font-medium text-textLightGrey focus:outline-none text-foreground",
      disabled && "cursor-not-allowed opacity-50",
      "border-none shadow-none"
    ),
    startAdornment: cn(
      "pl-3 text-sm font-medium text-textLightGrey",
      startAdornmentClassName
    ),
    startAdornmentSecondary: "text-sm font-medium text-textLightGrey",
    endAdornment: cn("absolute right-4 text-foreground font-medium text-sm"),
  };

  return (
    <Field className={classes.root}>
      {label && (
        <div className="flex justify-between items-center">
          <div>
            <Label className={classes.label}>{label}</Label>
            {labelTextNextToLabel && (
              <span className="ml-2 text-sm text-textLightGrey fomt">
                {labelTextNextToLabel}
              </span>
            )}
          </div>
          {labelAdorment && (
            <div className="text-lightBlue cursor-pointer">{labelAdorment}</div>
          )}
        </div>
      )}
      <div className={classes.inputWrapper}>
        {startAdornment && (
          <span
            ref={startAdornmentRef}
            className={cn(classes.startAdornment, "flex items-center gap-3")}
          >
            {startAdornment}
          </span>
        )}

        {searchBar ? (
          <Input
            className={classes.searchInput}
            type="text"
            disabled={disabled}
            onFocus={handleFocusChange}
            onBlur={handleBlurChange}
            {...rest}
          />
        ) : (
          <Input
            className={classes.input}
            disabled={disabled}
            onFocus={handleFocusChange}
            onBlur={handleBlurChange}
            {...rest}
          />
        )}
        <span className={classes.endAdornment}>
          {endAdornment && endAdornment}
        </span>
      </div>
      {(allocateSpaceForDescription || description) && (
        <Description className={classes.description}>
          {description ? description : "allocateSpaceForDescription"}
        </Description>
      )}
    </Field>
  );
};

export default InputText;
