"use client";

import Image from "next/image";
import MaskImage from "public/the-best-mask.svg";
import ShieldIcon from "public/icons/shield-icon.svg";
import SearchIcon from "public/icons/search-icon.svg";
import DataScrapingIcon from "public/icons/data-scrape.svg";
import SettingIcon from "public/icons/setting-icon.svg";
import FeaturesCard from "./FeaturesCard";
import TextureImage from "public/features-texture.png";
import { useTheme } from "next-themes";
import DarkTextureImage from "public/dark-features-texture.png";
import { useEffect, useState } from "react";

const Features = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="px-3 lg:px-0">
      <div className="relative max-w-1512 mx-auto">
        {mounted ? (
          currentTheme === "dark" ? (
            <Image
              alt=""
              src={DarkTextureImage}
              quality={100}
              className="absolute -z-10 -top-28 left-24"
            />
          ) : (
            <Image
              alt=""
              src={TextureImage}
              quality={100}
              className="absolute -z-10 -top-28 left-24"
            />
          )
        ) : null}
        <div className="relative z-50 max-w-[309px] mx-auto flex items-center justify-center">
          <Image
            src={MaskImage}
            alt=""
            quality={100}
            className="z-50 absolute -top-28 left-14"
          />
          <p className="text-2xl sm:text-3xl font-medium z-10">
            The best for a reason
          </p>
        </div>

        <div className="mt-16 z-50 max-w-1310 mx-auto grid grid-cols-1 lg:grid-cols-4 gap-9">
          <FeaturesCard
            icon={ShieldIcon}
            title="Brand Protection"
            desc="Secure your brand identity from malicious attacks."
            features={[
              "Safeguard Brand Identity",
              "Monitor Brand Mentions",
              "Prevent Price Scraping",
              "Ensure Data Privacy",
              "Combat Counterfeit Products",
              "Maintain Competitive Edge",
            ]}
          />

          <FeaturesCard
            icon={SearchIcon}
            title="SEO Utility"
            desc="Test and optimize your SEO strategy and ranking."
            features={[
              "Keyword Performance Monitoring",
              "Competitor Analysis",
              "SERP Tracking",
              "Ad Verification",
              "Unrestricted Web Scraping",
              "Access Geo-Restricted Data",
            ]}
          />

          <FeaturesCard
            icon={DataScrapingIcon}
            title="Data Scraping"
            desc="Mine or scrape data without any rate-limiting."
            features={[
              "Efficient Data Collection",
              "Bypass Geo-Restrictions",
              "Anonymity and Security",
              "Monitor Market Trends",
              "Web Automation",
              "Improve Data Accuracy",
            ]}
          />

          <FeaturesCard
            icon={SettingIcon}
            title="Automation"
            desc="Boost automation with reliable internet access."
            features={[
              "Seamless Workflow Automation",
              "Bypass IP Restrictions",
              "99.99% Uptime",
              "Efficient API Integration",
              "Enhanced Security",
              "Global Scalability",
            ]}
          />
        </div>

        <p className="mt-11 z-50 text-10 font-medium text-lightBlue text-center">
          AND MANY MORE ...
        </p>
      </div>
    </div>
  );
};
export default Features;
