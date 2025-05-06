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
  { name: "United Kingdom", flag: "GB", number: "648,185" },
  { name: "Japan", flag: "JP", number: "156,111" },
  { name: "Canada", flag: "CA", number: "617,181" },
  { name: "Australlia", flag: "AU", number: "159,018" },
  { name: "United States", flag: "US", number: "1,593,005" },
  { name: "Netherlands", flag: "NL", number: "351,067" },
  { name: "France", flag: "FR", number: "677,162" },
  { name: "Italy", flag: "IT", number: "85,761" },
  { name: "Canada", flag: "CA", number: "2,491,064" },
  { name: "Spain", flag: "ES", number: "683,195" },
  { name: "South Korea", flag: "KR", number: "1,742,016" },
  { name: "Sweden", flag: "SE", number: "51,662" },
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
