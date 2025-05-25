"use client";

import Button from "@/components/Button";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";
import TextureImage from "public/features-texture.png";
import DarkTextureImage from "public/dark-features-texture.png";

type LocationProps = {
  flag: string;
  name: string;
  number: string;
};

type Props = {
  location: string;
  btnUrl: string;
  locations: LocationProps[];
  bgTexture?: boolean;
};

const Location = ({ location, locations, bgTexture }: Props) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  const displayedLocations = showAll ? locations : locations.slice(0, 12);

  return (
    <div className="max-w-1512 mx-auto relative">
      {bgTexture &&
        (mounted ? (
          currentTheme === "dark" ? (
            <Image
              src={DarkTextureImage}
              alt=""
              width={1569}
              className="absolute -top-80 left-24 -z-10"
              quality={100}
            />
          ) : (
            <Image
              src={TextureImage}
              alt=""
              width={1569}
              className="absolute -top-16 left-24 -z-10"
              quality={100}
            />
          )
        ) : null)}

      <div className="max-w-[982px] mx-auto">
        <p className="text-3xl font-medium text-black dark:text-white text-center">
          {location}
        </p>
        <div className="mt-9 grid grid-cols-6 gap-5">
          {displayedLocations.map((location) => (
            <div
              className={cn(
                "rounded-lg p-3 bg-white/60 border border-border-gray flex flex-col items-center",
                "dark:bg-dark-300 dark:border-border-dark-300"
              )}
              key={location.name}
            >
              <Image
                quality={100}
                width={36}
                height={36}
                src={`/flags/${location.flag}.png`}
                alt="flag"
              />
              <TextSm className="font-medium text-black dark:text-white mt-3 text-center">
                {location.name}
              </TextSm>
              <TextXs className="text-black/70 dark:text-white/70 mt-2">
                {location.number}
              </TextXs>
            </div>
          ))}
        </div>

        {locations.length > 12 && (
          <div className="flex items-center justify-center mt-12">
            <Button
              variant="secondary"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "View Less" : "View More"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Location;
