"use client";

import Image, { StaticImageData } from "next/image";
import React, { useEffect, useState } from "react";
import QuoteImage from "public/icons/quote.svg";
import DarkQuoteImage from "public/products/quote.svg";
import FullStar from "public/icons/star-full.svg";
import EmptyStar from "public/icons/star-empty.svg";
import { useTheme } from "next-themes";

type Props = {
  image: StaticImageData;
  name: string;
  role: string;
  quote: string;
  stars: number;
};

const TrustCard: React.FC<Props> = ({ image, name, role, quote, stars }) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="border border-border-gray dark:border-border-dark-300 bg-white dark:bg-dark-200 min-w-[269px] p-3 rounded-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src={image} alt="" />
          <div className="text-left">
            <p className="text-xs font-medium text-black dark:text-white">
              {name}
            </p>
            <p className="mt-px text-10 text-grey8">{role}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Image
              key={index}
              src={index < stars ? FullStar : EmptyStar}
              alt="star"
            />
          ))}
        </div>
      </div>

      {mounted ? (
        currentTheme === "dark" ? (
          <Image src={DarkQuoteImage} alt="" className="mt-3" />
        ) : (
          <Image src={QuoteImage} alt="" className="mt-3" />
        )
      ) : null}

      <p className="mt-2.5 font-medium text-10 leading-4 text-left text-grey3">
        {quote}
      </p>
    </div>
  );
};
export default TrustCard;
