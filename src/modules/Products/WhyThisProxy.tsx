"use client";

import React, { useEffect, useState } from "react";
import TextSm from "@/components/Typography/TextSm";
import Image, { StaticImageData } from "next/image";
import TextureImage from "public/features-texture.png";
import DarkTextureImage from "public/dark-features-texture.png";
import CheckIcon from "public/icons/blue-tick-icon.svg";
import { useTheme } from "next-themes";

type Tabs = {
  id: number;
  image: StaticImageData;
  icon: StaticImageData;
  title: string;
  features: string[];
  darkImage?: StaticImageData;
};

type Props = { title: string; desc: string; tabs: Tabs[] };

const WhyThisProxy: React.FC<Props> = ({ title, desc, tabs }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [tabs.length]);

  return (
    <div className="max-w-1512 mx-auto relative">
      {mounted ? (
        currentTheme === "dark" ? (
          <Image
            src={DarkTextureImage}
            alt=""
            width={1569}
            className="absolute -top-16 left-24 -z-10"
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
      ) : null}

      <p className="text-3xl font-medium text-center">{title}</p>
      <TextSm className="text-black/70 dark:text-white/70 text-center max-w-[594px] mx-auto mt-3">
        {desc}
      </TextSm>

      <div className="mt-20 flex items-center gap-6 justify-center max-w-[1073px] mx-auto">
        <div className="flex-1">
          {mounted ? (
            currentTheme === "dark" ? (
              <Image
                unoptimized
                key={tabs[activeIndex].id}
                quality={100}
                src={tabs[activeIndex].darkImage ?? tabs[activeIndex].image}
                alt=""
                className="transition-opacity duration-500 ease-in-out"
              />
            ) : (
              <Image
                unoptimized
                key={tabs[activeIndex].id}
                quality={100}
                src={tabs[activeIndex].image}
                alt=""
                className="transition-opacity duration-500 ease-in-out"
              />
            )
          ) : null}
        </div>

        <div className="flex flex-col flex-1">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-darkBlue rounded shadow-feature-card-icon dark:shadow-none h-7 w-7 flex items-center justify-center">
                <Image
                  src={tabs[activeIndex].icon}
                  alt="icon"
                  quality={100}
                  unoptimized
                />
              </div>
              <p className="text-xl font-semibold text-black dark:text-white">
                {tabs[activeIndex].title}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              {tabs[activeIndex].features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-2 rounded-md bg-[#F4F4F5] dark:bg-dark-300 w-fit"
                >
                  <Image src={CheckIcon} alt="" />
                  <p className="text-xs font-medium text-grey6 dark:text-white">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 w-full h-[2px] bg-grey7 dark:bg-dark-300 overflow-hidden rounded-full relative">
            <div
              key={activeIndex}
              className="absolute left-0 top-0 h-full bg-primary-dark animate-progress"
            />
          </div>
        </div>
      </div>

      <p className="text-10 font-medium text-primary-dark mt-11 text-center">
        AND MANY MORE ...
      </p>
    </div>
  );
};
export default WhyThisProxy;
