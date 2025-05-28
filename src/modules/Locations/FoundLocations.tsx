"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import ArrowDownIcon from "public/icons/big-arrow-down.svg";
import ArrowDarkIcon from "public/icons/arrow-down-dark.svg";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import TextSm from "@/components/Typography/TextSm";

type Location = { name: string; flag: string; number: string };

type Props = { location: Location; locations: string[] };

const FoundLocations = ({ location, locations }: Props) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className={cn("mt-8 rounded-3xl bg-grey2 dark:bg-dark-200 p-8")}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            quality={100}
            width={36}
            height={36}
            src={`/flags/${location.flag}.png`}
            alt=""
          />
          <p className="text-base font-semibold text-black dark:text-white">
            Proxies by city in {location.name}
          </p>
        </div>
        <Image
          onClick={() => setIsOpen((prev) => !prev)}
          src={
            mounted
              ? currentTheme === "dark"
                ? ArrowDarkIcon
                : ArrowDownIcon
              : null
          }
          alt=""
          className={cn(
            "cursor-pointer transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </div>
      {isOpen && (
        <>
          <div className="w-full h-px mt-6 mb-8 bg-[#E9F2F7] dark:bg-border-dark-300"></div>
          <div className="max-w-[804px] mx-auto flex flex-wrap gap-4">
            {locations.map((loc) => (
              <TextSm
                className="border rounded border-[#CECECE] dark:border-border-dark-300 py-2.5 px-4 text-[#383838] dark:text-white"
                key={loc}
              >
                {loc}
              </TextSm>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
export default FoundLocations;
