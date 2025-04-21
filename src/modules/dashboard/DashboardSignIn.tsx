"use client";

import Button from "@/components/Button";
import TextSm from "@/components/Typography/TextSm";
import Image from "next/image";
import Link from "next/link";
import DashboardImage from "public/bottom-dashboard.png";
import ChevronIcon from "public/icons/chevron-right.svg";
import DarkDashImage from "public/dashboard-dark.png";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const DashboardSignIn = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="max-w-1512 mx-auto relative mb-60 lg:mb-0">
      {mounted ? (
        currentTheme === "dark" ? (
          <Image
            unoptimized
            src={DarkDashImage}
            alt=""
            priority
            quality={100}
          />
        ) : (
          <Image
            unoptimized
            src={DashboardImage}
            alt=""
            priority
            quality={100}
          />
        )
      ) : null}
      <div
        id="contactus"
        className="absolute z-40 top-3/4 left-0 md:left-[10%] lg:left-[29%]"
      >
        <p className="text-10 font-medium text-center text-lightBlue">
          STREAMLINE YOUR PROXY MANAGEMENT
        </p>
        <h2 className="text-3xl text-center font-medium mt-4">
          A Refreshed, Easy-to-Use Dashboard
        </h2>
        <TextSm className="text-black/70 dark:text-white/70 text-center mt-3">
          Experience a fresh, modern interface designed to simplify
          configuration, tracking, and automation.
        </TextSm>
        <div className="flex justify-center items-center mt-8">
          <Link href={"https://dashboard.beyondproxy.io"}>
            <Button RightIcon={ChevronIcon}>Sign in Now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default DashboardSignIn;
