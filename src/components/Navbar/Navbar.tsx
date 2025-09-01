"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import Link from "next/link";
import LogoIcon from "public/logo.svg";
import ChevronIcon from "public/icons/chevron-down.svg?comp";
import MenuIcon from "public/icons/menu-icon.svg";
import DarkMenuIcon from "public/icons/menu-dark.svg";
import style from "./Navbar.module.css";
import Button from "../Button";
import { useScreenContext } from "@/contexts/ScreenContext";
import { useEffect, useState } from "react";
import HamburgerMenu from "./HamburgerMenu";
import ThemeToggle from "../ThemeToggle";
import { useTheme } from "next-themes";
import DarkLogo from "public/logo.svg";
import ProxiesMenu from "./ProxiesMenu";
import { usePathname, useRouter } from "next/navigation";

const Navbar = ({
  hasCookie,
  className,
}: {
  hasCookie: string | undefined;
  className?: string;
}) => {
  const { isDesktopScreen } = useScreenContext();
  const [openMenu, setOpenMenu] = useState(false);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePricingClick = (e: React.MouseEvent) => {
    e.preventDefault();

    if (pathname !== "/") {
      router.push("/#pricing");
    } else {
      const section = document.getElementById("pricing");
      section?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentTheme = resolvedTheme || theme;

  return isDesktopScreen ? (
    <header className={cn("z-40 m-auto w-full", className)}>
      <div className="mx-auto max-w-1310 flex items-center justify-between">
        <Link href={"/"}>
          {mounted ? (
            currentTheme === "dark" ? (
              <Image
                src={DarkLogo}
                alt="logo"
                quality={100}
                className="max-w-36 h-auto"
              />
            ) : (
              <Image
                src={LogoIcon}
                alt="logo"
                quality={100}
                className="max-w-36 h-auto"
              />
            )
          ) : null}
        </Link>

        <nav>
          <ul
            className={cn(
              "flex gap-7 whitespace-nowrap",
              " *:dark:text-white/70"
            )}
          >
            <li className={cn("relative group", style.li)}>
              <button
                className={cn(
                  "text-sm font-normal",
                  "flex gap-1.5 items-center hover:text-black/70 dark:hover:text-white",
                  style.proxiesMenuButton
                )}
              >
                <p className="cursor-pointer">Proxies</p>
                <ChevronIcon
                  className={`text-foreground transition-transform duration-300 ${style.arrow}`}
                />
                <ProxiesMenu
                  className={`absolute top-4 left-0 ${style.proxyMenu}`}
                />
              </button>
            </li>
            <li
              onClick={handlePricingClick}
              className="text-sm font-normal cursor-pointer hover:text-black/70 dark:hover:text-white"
            >
              <a>Pricing</a>
            </li>
            <li className="text-sm font-normal cursor-pointer hover:text-black/70 dark:hover:text-white">
              <a href="#locations">Locations</a>
            </li>
            <li className="text-sm font-normal cursor-pointer hover:text-black/70 dark:hover:text-white">
              <a href={"/"} target="_blank">
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
        {hasCookie ? (
          <div className="flex gap-6">
            <Link href={"/"}>
              <Button>Dashboard</Button>
            </Link>
            <ThemeToggle />
          </div>
        ) : (
          <div className="flex gap-6">
            <Link href={"/"}>
              <Button>Login</Button>
            </Link>
            <Link href={"/"}>
              <Button variant="secondary">Register</Button>
            </Link>
            <ThemeToggle />
          </div>
        )}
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
        {mounted ? (
          currentTheme === "dark" ? (
            <Image src={DarkLogo} alt="logo" />
          ) : (
            <Image src={LogoIcon} alt="logo" />
          )
        ) : null}
      </Link>
      <button onClick={() => setOpenMenu(!openMenu)}>
        {mounted ? (
          currentTheme === "dark" ? (
            <Image className="cursor-pointer" src={DarkMenuIcon} alt="menu" />
          ) : (
            <Image className="cursor-pointer" src={MenuIcon} alt="menu" />
          )
        ) : null}
      </button>
      {openMenu && <HamburgerMenu setCloseMenu={() => setOpenMenu(false)} />}
    </header>
  );
};
export default Navbar;
