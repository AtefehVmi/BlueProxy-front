"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import Logo from "public/logo.svg";
import TextSm from "./Typography/TextSm";
import TextXs from "./Typography/TextXs";
import Button from "./Button";
import Link from "next/link";
import DarkLogo from "public/logo.svg";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const navigation = [
  { name: "Login", href: "/" },
  { name: "Register", href: "/" },
];

const services = [
  { name: "Residential Proxies", href: "/products/rotating-residential" },
  { name: "ISP Proxies", href: "/products/isp" },
  { name: "Datacenter Proxies", href: "/" },
];

const Footer = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div
      className={cn(
        "border-t rounded border-border-gray-3 dark:border-dark-200 px-3 lg:px-0"
      )}
    >
      <div className="max-w-[1312px] mx-auto mt-10 mb-6 flex flex-col md:flex-row justify-between items-start">
        <div>
          {mounted ? (
            currentTheme === "dark" ? (
              <Image
                src={DarkLogo}
                alt=""
                quality={100}
                className="max-w-36 h-auto"
              />
            ) : (
              <Image
                src={Logo}
                alt=""
                quality={100}
                className="max-w-36 h-auto"
              />
            )
          ) : null}
          <TextSm className="mt-3 text-black/70 dark:text-white/70">
            Gain a competitive edge with our high-performing residential
            proxies.
          </TextSm>
          <div className="mt-10 lg:mt-20 flex items-center gap-7">
            <TextXs className="text-lightBlue font-medium">
              NEED LARGER QUANTITIES?
            </TextXs>
            <Link href={"/"} target="_blank">
              <Button variant="secondary">Chat with an agent</Button>
            </Link>
          </div>
          <p className="text-10 mt-5 text-black/50 dark:text-white/50">
            Our specialised proxy team of experts are always available to help
            you find the right solution for any project.
          </p>
        </div>

        <div className="flex gap-[71px] mt-10 lg:mt-0">
          <div>
            <TextSm className="font-medium mb-5">Services</TextSm>
            <div className="flex flex-col gap-2.5">
              {services.map((item) => (
                <Link className="" href={item.href} key={item.name}>
                  <TextSm className="text-black/70 dark:text-white/70 dark:hover:text-white hover:text-black">
                    {item.name}
                  </TextSm>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <TextSm className="font-medium mb-5">Navigation</TextSm>
            <div className="flex flex-col gap-2.5">
              {navigation.map((item) => (
                <Link href={item.href} key={item.name}>
                  <TextSm className="text-black/70 dark:text-white/70 dark:hover:text-white hover:text-black">
                    {item.name}
                  </TextSm>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Footer;
