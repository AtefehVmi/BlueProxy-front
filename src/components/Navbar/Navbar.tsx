"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import Link from "next/link";
import LogoIcon from "public/logo.svg";
import ChevronIcon from "public/icons/chevron-down.svg";
import MenuIcon from "public/icons/menu-icon.svg";
import style from "./Navbar.module.css";
import Button from "../Button";
import { useScreenContext } from "@/contexts/ScreenContext";
import { useState } from "react";
import HamburgerMenu from "./HamburgerMenu";
import ThemeToggle from "../ThemeToggle";
import { useTheme } from "next-themes";
import DarkLogo from "public/logo-dark.svg";

const Navbar = ({ className }: { className?: string }) => {
  const { isDesktopScreen } = useScreenContext();
  const [openMenu, setOpenMenu] = useState(false);
  const { theme } = useTheme();

  return isDesktopScreen ? (
    <header className={cn("z-40 m-auto w-full", className)}>
      <div className="mx-auto max-w-1310 flex items-center justify-between">
        <Link href={""}>
          <Image
            src={theme === "dark" ? DarkLogo : LogoIcon}
            alt="logo"
            quality={100}
          />
        </Link>

        <nav>
          <ul
            className={cn(
              "flex gap-7 whitespace-nowrap",
              " *:dark:text-white/70"
            )}
          >
            <li className={cn("relative group", style.li)}>
              <div
                className={cn(
                  "text-sm font-normal",
                  "flex gap-1.5 items-center hover:text-black/70 dark:hover:text-white"
                )}
              >
                <p className="cursor-pointer"> Products</p>
                <Image
                  src={ChevronIcon}
                  alt=""
                  className={`transition-transform duration-300 ${style.arrow}`}
                />
              </div>
            </li>
            <li className="text-sm font-normal cursor-pointer hover:text-black/70 dark:hover:text-white">
              <a href="#pricing">Pricing</a>
            </li>
            <li className="text-sm font-normal cursor-pointer hover:text-black/70 dark:hover:text-white">
              <a href="#locations">Locations</a>
            </li>
            <li className="text-sm font-normal cursor-pointer hover:text-black/70 dark:hover:text-white">
              <a href="#contactus">Contact Us</a>
            </li>
          </ul>
        </nav>

        <div className="flex gap-6">
          <Link href={"https://dashboard.beyondproxy.io"}>
            <Button>Login</Button>
          </Link>
          <Link href={"https://dashboard.beyondproxy.io"}>
            <Button variant="secondary">Register</Button>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  ) : (
    <header
      className={cn(
        "z-20 mx-auto w-full px-3 py-5 relative",
        "flex items-center justify-between"
      )}
    >
      <Link href={""}>
        <Image src={LogoIcon} alt="logo" />
      </Link>
      <button onClick={() => setOpenMenu(!openMenu)}>
        <Image className="cursor-pointer" src={MenuIcon} alt="menu" />
      </button>
      {openMenu && <HamburgerMenu setCloseMenu={() => setOpenMenu(false)} />}
    </header>
  );
};
export default Navbar;
