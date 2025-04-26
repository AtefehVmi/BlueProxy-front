"use client";

import { useEffect, useState } from "react";
import TextSm from "@/components/Typography/TextSm";
import Image from "next/image";
import TextureImage from "public/features-texture.png";
import RotatingImage1 from "public/products/rotating-first.png";
import RotatingImage2 from "public/products/rotating-second.png";
import RotatingImage3 from "public/products/rotating-third.png";
import ShieldIcon from "public/icons/shield.svg";
import CheckIcon from "public/icons/blue-tick-icon.svg";
import BotsIcon from "public/icons/bots.svg";
import GeoIcon from "public/icons/geo.svg";

const tabs = [
  {
    id: 0,
    image: RotatingImage1,
    icon: ShieldIcon,
    title: "Avoid Detection & Bans",
    features: [
      "Websites are smart—they can often detect and block data center proxies.",
      "Residential proxies look like normal user traffic, so you’re way less likely to get blocked.",
      "Ideal for sensitive tasks like automation, scraping, or managing multiple accounts.",
    ],
  },
  {
    id: 1,
    image: RotatingImage2,
    icon: BotsIcon,
    title: "Better for Bots & Automation",
    features: [
      "If you're using bots (for sneakers, tickets, social media, etc.), residential proxies mimic real user behavior",
      "This keeps your bots from being flagged, which is crucial for scaling operations safely.",
    ],
  },
  {
    id: 2,
    image: RotatingImage3,
    icon: GeoIcon,
    title: "Bypass Geo-Restrictions",
    features: [
      "Want to access a site or content only available in a certain country? Residential proxies can make it look like you're browsing from anywhere in the world.",
      "Common use cases: streaming services, price comparisons, ad testing, and more.",
    ],
  },
];

const WhyThisProxy = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-1512 mx-auto relative">
      <Image
        src={TextureImage}
        alt=""
        width={1569}
        className="absolute -top-16 left-24 -z-10"
        quality={100}
      />

      <p className="text-3xl font-medium text-center">
        why should we use residential proxy?
      </p>
      <TextSm className="text-black/70 text-center max-w-[594px] mx-auto mt-3">
        Great question! Using a residential proxy gives you a serious edge when
        it comes to privacy, access, and avoiding detection. Here&apos;s a
        deeper look at why you’d want to use one:
      </TextSm>

      <div className="mt-20 flex items-center gap-6 justify-center max-w-[1073px] mx-auto">
        <div className="flex-1">
          <Image
            key={tabs[activeIndex].id}
            quality={100}
            src={tabs[activeIndex].image}
            alt=""
            className="transition-opacity duration-500 ease-in-out"
          />
        </div>

        <div className="flex flex-col flex-1">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-darkBlue rounded shadow-feature-card-icon h-7 w-7 flex items-center justify-center">
                <Image
                  src={tabs[activeIndex].icon}
                  alt="icon"
                  quality={100}
                  unoptimized
                />
              </div>
              <p className="text-xl font-semibold text-black">
                {tabs[activeIndex].title}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              {tabs[activeIndex].features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-2 rounded-md bg-[#F4F4F5] w-fit"
                >
                  <Image src={CheckIcon} alt="" />
                  <p className="text-xs font-medium text-grey6">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 w-full h-[2px] bg-grey7 overflow-hidden rounded-full relative">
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
