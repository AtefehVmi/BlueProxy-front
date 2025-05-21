"use client";

import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import Image, { StaticImageData } from "next/image";
import TextureImage from "public/hero-texture.png";
import DarkTextureImage from "public/her-texture-dark.png";
import cn from "@/utils/cn";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

type Props = {
  title: string;
  desc: string;
  image: StaticImageData;
  darkImage: StaticImageData;
  firstBtnText: string;
  firstBtnUrl: string;
  secBtnText: string;
  secBtnUrl: string;
};

const ProductHero: React.FC<Props> = ({
  title,
  desc,
  image,
  darkImage,
  firstBtnText,
  firstBtnUrl,
  secBtnText,
  secBtnUrl,
}) => {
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
          />
        ) : (
          <Image
            src={TextureImage}
            alt=""
            className="absolute z-0 top-8"
            quality={100}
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
          <h1 className="font-medium text-45">{title}</h1>
          <TextXs className="mt-4 text-black/70 dark:text-white/70">
            {desc}
          </TextXs>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6 mt-8 whitespace-nowrap">
            <Link href={firstBtnUrl}>
              <Button className="px-6 py-3">{firstBtnText}</Button>
            </Link>
            <Link href={secBtnUrl}>
              <Button variant="secondary" className="px-7 py-3">
                {secBtnText}
              </Button>
            </Link>
          </div>
        </div>
        <div className="z-10 lg:-mr-56">
          {mounted ? (
            currentTheme === "dark" ? (
              <div className="border rounded-xl border-border-grey-4 dark:border-border-dark-700 bg-grey5/70 dark:bg-dark-400/70">
                <Image
                  src={darkImage}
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
                  src={image}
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
export default ProductHero;
