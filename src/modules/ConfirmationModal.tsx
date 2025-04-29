"use client";
import Modal from "@/components/Modal";
import useDisclosure from "@/hooks/useDisclosure";
import React, { useEffect } from "react";

import ConfirmationImage from "public/images/conf-icons.png";
import Image from "next/image";
import Button from "@/components/Button";
import Link from "next/link";

const ConfirmationModal = ({
  code,
  open,
}: {
  code?: string;
  open: boolean;
}) => {
  const { isOpen, onClose, setIsOpen } = useDisclosure(open);

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  return (
    <Modal
      isOpen={isOpen}
      handleClose={onClose}
      hasCloseButton={false}
      className="!p-4 max-w-sm"
    >
      <div>
        <div className="bg-primary-dark/10 dark:bg-dark-200 flex justify-center items-center py-10 rounded-xl conf-bg">
          <Image src={ConfirmationImage} alt="" unoptimized />
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <p className="font-bold">Free 1 GB of Residential Proxies</p>
        <p className="text-sm">
          You are using the trial code:{" "}
          <span className="font-bold">{code}</span>
          <br />
          To claim your 1 GB trial, sign up now to get started
        </p>
      </div>
      <div className="flex gap-2 w-full *:flex-1">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Link
          href={"https://dashboard.beyondproxy.io/sign-up"}
          className="w-full"
        >
          <Button variant="primary" className="w-full">
            Sign up
          </Button>
        </Link>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
