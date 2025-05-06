"use client";

import TextSm from "@/components/Typography/TextSm";
import cn from "@/utils/cn";
import Image from "next/image";
import ArrowDown from "public/arrow-down.png";
import GlobeImage from "public/products/globe-image.png";
import React, { useEffect, useState } from "react";
import LineImage from "public/products/desc-line.png";
import DarkLineImage from "public/products/desc-line-black.png";
import { useTheme } from "next-themes";
import DarkGlobeImage from "public/products/globe-dark.png";

type Props = { title: string; desc: string; texts: string[] };

const ProductDesc: React.FC<Props> = ({ title, desc, texts }) => {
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
              unoptimized
              quality={100}
              src={DarkGlobeImage}
              alt="globe"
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
            "max-w-[402px] absolute left-0 sm:left-1/4 lg:left-[57%] top-[40%] lg:top-10",
            "text-center lg:text-left"
          )}
        >
          <p className="text-10 font-medium text-lightBlue">
            PREMIUM QUALITY PROXIES
          </p>
          <div className="mt-4 max-w-[382px]">
            <p className="text-3xl font-medium">{title}</p>
            <TextSm className="mt-5 text-black/70 dark:text-white/70">
              {desc}
            </TextSm>
          </div>

          <div className="mt-6 flex items-center gap-2">
            {mounted ? (
              currentTheme === "dark" ? (
                <Image src={DarkLineImage} alt="" className="h-full" />
              ) : (
                <Image src={LineImage} alt="" />
              )
            ) : null}
            <div className="flex flex-col gap-6">
              {texts.map((text, index) => (
                <TextSm
                  className="leading-5 font-medium text-black/80 dark:text-white/80"
                  key={index}
                >
                  {text}
                </TextSm>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDesc;
