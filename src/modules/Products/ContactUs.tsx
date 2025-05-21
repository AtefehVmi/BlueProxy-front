"use client";

import Button from "@/components/Button";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useEffect, useState } from "react";

const ContactUs = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="max-w-1512 mx-auto">
      <div className="max-w-[1091px] mx-auto rounded-xl bg-contact-bg bg-cover bg-no-repeat py-16 px-14">
        <div className="flex items-center justify-between">
          <p className="font-bold text-2xl text-white">
            Contact Us to claim your free trial
          </p>
          <Link href={"https://t.me/beyondproxysupport"} target="_blank">
            <Button
              variant={
                mounted
                  ? currentTheme === "dark"
                    ? "secondary"
                    : "primary"
                  : "primary"
              }
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default ContactUs;
