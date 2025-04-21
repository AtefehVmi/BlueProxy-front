"use client";

import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import Image from "next/image";
import Divider from "public/divider.png";
import DarkDivider from "public/divider-dark.png";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const solutions = [
  {
    title: "Residential Proxies",
    desc: "Utilize our residential proxies for unparalleled reliability and anonymity.  Ideal for accessing geo-restricted content and ensuring genuine IP  addresses.",
  },
  {
    title: "ISP Proxies",
    desc: "Experience the best of both worlds with our ISP proxies. Combining the speed of  datacenter proxies and the reliability of residential proxies.",
  },
  {
    title: "Datacenter Proxies",
    desc: "Opt for our datacenter proxies for exceptional speed and  cost-effectiveness. Perfect for tasks requiring high bandwidth and rapid data scraping.",
  },
];

const BestProxySolution = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="max-w-1512 mx-auto">
      <div className="max-w-[1044px] xl:ml-24 text-center lg:text-left">
        <p className="text-10 font-medium text-lightBlue">
          PROXIES BUILT FOR EVERY NEED
        </p>
        <h2 className="text-3xl font-medium mt-4">
          Finding the Perfect
          <br /> Proxy Solution
        </h2>
        <TextSm className="text-black/70 dark:text-white/70 mt-3">
          Combine reliability and speed with the right proxies.
        </TextSm>

        <div className="flex gap-2 sm:gap-8 mt-12">
          {solutions.map((item, index) => (
            <React.Fragment key={item.title}>
              <div>
                <TextSm className="font-medium">{item.title}</TextSm>
                <TextXs className="text-black/70 dark:text-white/70 mt-2">
                  {item.desc}
                </TextXs>
              </div>
              {index < 2 &&
                (mounted ? (
                  currentTheme === "dark" ? (
                    <Image
                      src={DarkDivider}
                      alt="divider"
                      className="w-[1.81px] h-auto"
                    />
                  ) : (
                    <Image
                      src={Divider}
                      alt="divider"
                      className="w-[1.81px] h-auto"
                    />
                  )
                ) : null)}
            </React.Fragment>
          ))}
        </div>

        <p className="text-10 text-black/50 dark:text-white/50 mt-7">
          Experience the best of both worlds with our ISP proxies. Combining the
          speed of datacenter proxies and the reliability of residential
          proxies, they are perfect for versatile use cases.
        </p>
      </div>
    </div>
  );
};
export default BestProxySolution;
