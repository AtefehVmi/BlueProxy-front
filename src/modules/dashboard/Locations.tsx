"use client";

import Button from "@/components/Button";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import TextureImage from "public/features-texture.png";
import DarkTextureImage from "public/dark-features-texture.png";
import { useTheme } from "next-themes";

const locations = [
  { name: "United States", flag: "US", number: "1,450,886" },
  { name: "Germany", flag: "DU", number: "439,883" },
  { name: "United Kingdom", flag: "GB", number: "421,770" },
  { name: "France", flag: "FR", number: "418,633" },
  { name: "Canada", flag: "CA", number: "373,796" },
  { name: "Brazil", flag: "BR", number: "908,824" },
  { name: "Spain", flag: "ES", number: "781,766" },
  { name: "Italy", flag: "IT", number: "393,154" },
  { name: "Vietnam", flag: "VI", number: "460,712" },
  { name: "Philippines", flag: "PH", number: "545,729" },
  { name: "Poland", flag: "PO", number: "374,871" },
  { name: "Japan", flag: "JP", number: "487,067" },
];

type Props = { title?: string; btnText?: string; bgTexture?: boolean };

const Locations: React.FC<Props> = ({ title, btnText, bgTexture = false }) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div id="locations" className="max-w-1512 mx-auto relative z-0">
      {bgTexture &&
        (mounted ? (
          currentTheme === "dark" ? (
            <Image
              src={DarkTextureImage}
              alt=""
              width={1569}
              className="absolute -top-56 left-24 -z-10"
              quality={100}
            />
          ) : (
            <Image
              src={TextureImage}
              alt=""
              width={1569}
              className="absolute -top-56 left-24 -z-10"
              quality={100}
            />
          )
        ) : null)}

      <div className="max-w-[982px] mx-auto">
        <h2 className="text-3xl text-center font-medium">
          {title ?? "Popular Proxy Locations"}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[22px] mt-9">
          {locations.map((item) => (
            <div
              key={item.name}
              className={cn(
                "rounded-lg border border-border-gray dark:border-border-gray/15 shadow-feature-card backdrop-blur",
                "p-3 bg-white/60 dark:bg-dark-200 flex flex-col items-center"
              )}
            >
              <Image
                src={`/flags/${item.flag}.png`}
                alt={item.flag}
                quality={100}
                width={36}
                height={36}
              />
              <TextSm className="font-medium mt-3">{item.name}</TextSm>
              <TextXs className="text-black/70 dark:text-white/70 mt-2">
                {item.number}
              </TextXs>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center mt-12">
          <Button href={"/locations"} variant="secondary">
            {btnText ?? "View More"}
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Locations;
