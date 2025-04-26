"use client";

import TextSm from "@/components/Typography/TextSm";
import TravelIcon from "public/icons/travel-icon.svg";
import PriceIcon from "public/icons/price-icon.svg";
import AdIcon from "public/icons/ad-icon.svg";
import BrandIcon from "public/icons/brand-icon.svg";
import AltDataIcon from "public/icons/alt-data-icon.svg";
import ShiledIcon from "public/icons/threatProtection-icon.svg";
import MonitorIcon from "public/icons/monitor-icon.svg";
import FoodDeliveryIcon from "public/icons/delivery-icon.svg";
import EmailIcon from "public/icons/email-icon.svg";
import cn from "@/utils/cn";
import TextXs from "@/components/Typography/TextXs";
import Image from "next/image";
import Ellipse from "public/ellipse.png";
import DarkEllipse from "public/ellipse-dark.png";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const businessUsages = [
  { title: "Travel Aggregation", icon: TravelIcon },
  { title: "Price Comparison", icon: PriceIcon },
  { title: "Ad Verification", icon: AdIcon },
  { title: "Brand Protection", icon: BrandIcon },
  { title: "Alternative Data", icon: AltDataIcon },
  { title: "Threat  Intelligence", icon: ShiledIcon },
  { title: "Website Monitoring", icon: MonitorIcon },
  { title: "Food Delivery Data", icon: FoodDeliveryIcon },
  { title: "Email Protection", icon: EmailIcon },
];

const BusinessProxyUsage = ({ bgTexture = true }: { bgTexture?: boolean }) => {
  const firstRow = businessUsages.slice(0, 5);
  const secondRow = businessUsages.slice(5, 9);

  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="relative max-w-1512 mx-auto">
      {bgTexture && mounted ? (
        currentTheme === "dark" ? (
          <Image
            src={DarkEllipse}
            className="absolute -z-10 -top-40 left-0"
            alt=""
          />
        ) : (
          <Image
            src={Ellipse}
            className="absolute -z-10 -top-40 left-0"
            alt=""
          />
        )
      ) : null}
      <div className="max-w-[820px] mx-auto">
        <h2 className="text-3xl font-medium text-center">
          How Businesses Leverage Our Proxies
        </h2>
        <TextSm className="mt-3 text-black/70 dark:text-white/70 text-center">
          Tailored use cases for projects of any size and scope
        </TextSm>

        <div className="mt-10 overflow-auto lg:overflow-visible">
          <div className="flex gap-23">
            {firstRow.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "rounded-md dark:bg-dark-200 border border-border-gray dark:border-border-gray/15",
                  "flex items-center min-w-fit px-3 py-2 gap-3 whitespace-nowrap  shadow-feature-card backdrop-blur"
                )}
              >
                <Image src={item.icon} alt="" />
                <TextXs>{item.title}</TextXs>
              </div>
            ))}
          </div>
          <div className="flex gap-23 mt-6 lg:mx-[67px]">
            {secondRow.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "rounded-md dark:bg-dark-200 border min-w-fit border-border-gray dark:border-border-gray/15",
                  "flex items-center px-3 py-2 gap-3 whitespace-nowrap shadow-feature-card backdrop-blur"
                )}
              >
                <Image src={item.icon} alt="" />
                <TextXs>{item.title}</TextXs>
              </div>
            ))}
          </div>
        </div>
        <p className="text-10 font-medium text-lightBlue mt-4 text-center">
          AND MORE ...
        </p>
      </div>
    </div>
  );
};
export default BusinessProxyUsage;
