"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import LogoIcon from "public/logo.svg";
import MenuIcon from "public/icons/menu-icon.svg";
import Button from "../Button";
import { useTheme } from "next-themes";
import DarkLogo from "public/logo.svg";
import DarkMenuIcon from "public/icons/menu-dark.svg";
import ThemeToggle from "../ThemeToggle";

interface HamburgerMenuProps {
  setCloseMenu: () => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ setCloseMenu }) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div
      className={cn(
        "bg-white dark:bg-black h-screen border-b border-border-gray-2 w-screen",
        "flex flex-col justify-between z-50 absolute left-0 top-0 px-3 py-5"
      )}
    >
      <div>
        <div className="flex justify-between items-center">
          <Link href={""}>
            {mounted ? (
              currentTheme === "dark" ? (
                <Image src={DarkLogo} alt="logo" className="max-w-24 h-auto" />
              ) : (
                <Image src={LogoIcon} alt="logo" className="max-w-24 h-auto" />
              )
            ) : null}
          </Link>

          <button onClick={setCloseMenu}>
            {mounted ? (
              currentTheme === "dark" ? (
                <Image
                  className="cursor-pointer"
                  src={DarkMenuIcon}
                  alt="menu"
                />
              ) : (
                <Image className="cursor-pointer" src={MenuIcon} alt="menu" />
              )
            ) : null}
          </button>
        </div>
        <div className="bg-white dark:bg-black py-5 w-full">
          <nav>
            <ul
              className={cn(
                "flex flex-col gap-2",
                "text-sm font-normal text-black *:dark:text-white/70"
              )}
            >
              <li className="cursor-pointer hover:bg-black/15 dark:hover:text-white py-3 rounded-lg px-2">
                Products
              </li>
              <li className="cursor-pointer hover:bg-black/15 dark:hover:text-white py-3 rounded-lg px-2">
                <a href="#pricing">Pricing</a>
              </li>
              <li className="cursor-pointer hover:bg-black/15 dark:hover:text-white py-3 rounded-lg px-2">
                <a href="#locations">Locations</a>
              </li>
              <li className="cursor-pointer hover:bg-black/15 dark:hover:text-white py-3 rounded-lg px-2">
                <a href="#contactus">Contact Us</a>
              </li>
            </ul>
          </nav>
        </div>

        <ThemeToggle />
      </div>

      <div className="mt-5 flex gap-6">
        <Button className="w-1/2">Login</Button>
        <Button className="w-1/2" variant="secondary">
          Register
        </Button>
      </div>
    </div>
  );
};
export default HamburgerMenu;
