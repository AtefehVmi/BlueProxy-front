"use client";

import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import Image from "next/image";
import ArrowDown from "public/arrow-down.png";
import GlobeImage from "public/globe.png";
import DarkGlobeImage from "public/globe-dark.png";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const features = [
  "90M+ Residential IPs",
  "<15ms Ping",
  "99.9% Uptime Guarantee",
];

const PremiumQualityProxies = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="max-w-1404 mx-auto mb-40 md:mb-0">
      <div>
        <TextSm className="text-center">With Premium Quality Proxies</TextSm>
        <div className="mt-12 flex items-center justify-center">
          <Image quality={100} src={ArrowDown} alt="" />
        </div>
      </div>

      <div className="py-5"></div>

      <div className="flex relative">
        {mounted ? (
          currentTheme === "dark" ? (
            <Image
              quality={100}
              src={DarkGlobeImage}
              alt="globe"
              unoptimized
              className="mb-80 lg:mb-0 ml-10 sm:ml-20 md:ml-36 lg:ml-20"
            />
          ) : (
            <Image
              unoptimized
              quality={100}
              src={GlobeImage}
              alt="globe"
              className="mb-80 lg:mb-0 ml-10 sm:ml-20 md:ml-36 lg:ml-20"
            />
          )
        ) : null}
        <div
          className={cn(
            "max-w-[402px] absolute left-0 sm:left-1/4 lg:left-[57%] top-[40%] lg:top-[18%]",
            "text-center lg:text-left"
          )}
        >
          <p className="text-10 font-medium text-lightBlue">
            PREMIUM QUALITY PROXIES
          </p>
          <div className="mt-4 max-w-[382px]">
            <p className="text-3xl font-medium">
              More than just a proxy provider
              <span className="text-lightBlue">.</span>
            </p>
            <TextSm className="mt-5 text-black/70 dark:text-white/70">
              Our residential proxy network offers over 90M+ IPs with an average
              ping under 15ms, making it one of the fastest and most versatile
              solutions. Explore the many use cases we support below.
            </TextSm>
          </div>
          <ul className="flex flex-wrap md:flex-nowrap gap-2 mt-6">
            {features.map((item) => (
              <li
                className="p-3 rounded-lg bg-grey dark:bg-dark-200"
                key={item}
              >
                <TextXs className="font-medium whitespace-nowrap cursor-pointer hover:text-lightBlue">
                  {item}
                </TextXs>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
export default PremiumQualityProxies;
