"use client";

import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import GoogleIcon from "public/icons/google-icon.svg";
import DashboardImage from "public/dashboard.png";
import Image from "next/image";
import TextureImage from "public/hero-texture.png";
import DarkTextureImage from "public/her-texture-dark.png";
import DashboardDarkImage from "public/hero-dark.png";
import cn from "@/utils/cn";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const Hero = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="relative max-w-1512 mx-auto">
      {mounted ? (
        currentTheme === "dark" ? (
          <Image
            src={DarkTextureImage}
            alt=""
            className="absolute z-0 top-8"
            quality={100}
            priority
          />
        ) : (
          <Image
            src={TextureImage}
            alt=""
            className="absolute z-0 top-8"
            quality={100}
            priority
          />
        )
      ) : null}
      <div
        className={cn(
          "max-w-1404 ml-auto",
          "flex flex-col lg:flex-row gap-6 items-center pt-16 overflow-hidden xl:overflow-visible"
        )}
      >
        <div className="max-w-[36.75rem] z-10 text-center lg:text-left">
          <h1 className="font-medium text-45">
            Your key to unrestricted
            <br /> internet access
          </h1>
          <TextXs className="mt-4 text-black/70 dark:text-white/70">
            Unlock Unmatched Speed and Reliability with Our Advanced Ethical
            Proxy Network – Over 90M+ Proxies and 99.9% Guaranteed Uptime to
            Power Your Success!
          </TextXs>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6 mt-8 whitespace-nowrap">
            <Link href={"https://dashboard.beyondproxy.io"}>
              <Button>Get connected Today</Button>
            </Link>
            <Link href={"https://dashboard.beyondproxy.io"}>
              <Button variant="secondary" RightIcon={GoogleIcon}>
                Sign in with Google
              </Button>
            </Link>
          </div>
        </div>
        <div className="z-10 lg:-mr-56">
          {mounted ? (
            currentTheme === "dark" ? (
              <div className="border rounded-xl border-border-grey-4 dark:border-border-dark-700 bg-grey5/70 dark:bg-dark-400/70">
                <Image
                  src={DashboardDarkImage}
                  quality={100}
                  priority
                  width={1020}
                  height={558}
                  unoptimized
                  className="rounded-xl m-3"
                  alt="dashboard image"
                />
              </div>
            ) : (
              <div className="border rounded-xl border-border-grey-4 dark:border-border-dark-700 bg-grey5/70 dark:bg-dark-400/70">
                <Image
                  src={DashboardImage}
                  quality={100}
                  priority
                  width={1020}
                  height={558}
                  unoptimized
                  className="rounded-xl m-3"
                  alt="dashboard image"
                />
              </div>
            )
          ) : null}
        </div>
      </div>
    </div>
  );
};
export default Hero;
