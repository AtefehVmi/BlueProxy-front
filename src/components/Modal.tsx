"use client";

import { Dialog, DialogPanel } from "@headlessui/react";
import cn from "@/utils/cn";
import React from "react";
import CrossIcon from "public/icons/cross.svg";

interface ModalProps {
  className?: string;
  isOpen: boolean;
  hasCloseButton?: boolean;
  handleClose: () => void;
  children: React.ReactNode;
}

const Modal = ({
  className,
  isOpen,
  handleClose,
  hasCloseButton = true,
  children,
}: ModalProps) => {
  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      transition
      className="z-10 fixed inset-0 outline-none flex w-screen items-center justify-center bg-black/40 md:p-4 transition duration-300 ease-out data-[closed]:opacity-0"
    >
      <DialogPanel
        className={cn(
          "relative w-full overflow-scroll lg:overflow-hidden",
          "bg-white dark:bg-dark-300 max-w-lg p-3 md:p-8 rounded-2xl flex flex-col justify-between gap-4",
          className
        )}
      >
        {children}
        {hasCloseButton && (
          <button
            className="absolute right-5 top-4 md:top-9 w-[18px] h-[18px]"
            onClick={handleClose}
          >
            <CrossIcon />
          </button>
        )}
      </DialogPanel>
    </Dialog>
  );
};

export default Modal;
