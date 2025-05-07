"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import ArrowDownIcon from "public/icons/big-arrow-down.svg";
import ArrowDarkIcon from "public/icons/arrow-down-dark.svg";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type Location = { name: string; flag: string; number: string };

type Props = { location: Location };

const FoundLocations = ({ location }: Props) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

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
          src={
            mounted
              ? currentTheme === "dark"
                ? ArrowDarkIcon
                : ArrowDownIcon
              : null
          }
          alt=""
          className="cursor-pointer"
        />
      </div>
    </div>
  );
};
export default FoundLocations;
