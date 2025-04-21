"use client";

import TextSm from "@/components/Typography/TextSm";
import TabGroup from "./TabGroup";
import Image from "next/image";
import ProxyImage1 from "public/explore-proxies.png";
import ProxyImage2 from "public/explore-proxies-green.png";
import ProxyImage3 from "public/explore-proxies-red.png";
import ProxyDarkImage from "public/services-dark.png";
import { useEffect, useState } from "react";
import cn from "@/utils/cn";
import { useTheme } from "next-themes";

const tabs = [
  {
    id: 0,
    image: ProxyImage1,
    header: "Residential Proxies",
    colors: "bg-lightBlue2 dark:bg-dark-200 border-borderBlue text-lightBlue3",
    containerColor: "bg-lightBlue4",
  },
  {
    id: 1,
    image: ProxyImage2,
    header: "ISP Proxies",
    colors:
      "bg-lightGreen3 dark:bg-dark-200 border-borderGreen text-lightGreen1",
    containerColor: "bg-lightGreen2",
  },
  {
    id: 2,
    image: ProxyImage3,
    header: "Datacenter Proxies",
    colors: "bg-lightRed3 dark:bg-dark-200 border-borderRed text-lightRed1",
    containerColor: "bg-lightRed2",
  },
];

const ExploreProxyServices = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div
      className={cn("p-5 lg:p-20 dark:bg-dark-200", activeTab.containerColor)}
    >
      <div className="flex flex-col items-center text-center px-3 sm:px-0">
        <p className="text-10 font-medium text-lightBlue">
          Unique Proxies, Ultimate Performance
        </p>
        <h2 className="text-3xl font-medium mt-4">
          Explore Our Proxy Services
        </h2>
        <TextSm className="text-black/70 dark:text-white/70 mt-3">
          Discover the unique features and benefits of each proxy solution we
          offer.
        </TextSm>

        <TabGroup
          className="mt-8 whitespace-nowrap"
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
      <div className="flex items-center justify-center mt-5 px-3 md:px-0">
        {mounted ? (
          currentTheme === "dark" ? (
            <Image
              unoptimized
              alt=""
              src={ProxyDarkImage}
              quality={100}
              priority
            />
          ) : (
            <Image
              unoptimized
              alt=""
              src={activeTab.image}
              quality={100}
              priority
            />
          )
        ) : null}
      </div>
    </div>
  );
};
export default ExploreProxyServices;
