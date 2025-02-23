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

const Navbar = ({ className }: { className?: string }) => {
  const { isDesktopScreen } = useScreenContext();
  const [openMenu, setOpenMenu] = useState(false);

  return isDesktopScreen ? (
    <header className={cn("z-40 m-auto w-full", className)}>
      <div className="mx-auto max-w-1310 flex items-center justify-between">
        <Link href={""}>
          <Image src={LogoIcon} alt="logo" />
        </Link>

        <nav>
          <ul className="flex gap-7 whitespace-nowrap">
            <li className={cn("relative group", style.li)}>
              <div
                className={cn(
                  "text-xs font-normal text-black/70 hover:text-black",
                  "flex gap-1.5 items-center"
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
            <li className="text-xs font-normal text-black/70 cursor-pointer hover:text-black">
              <a href="#pricing">Pricing</a>
            </li>
            <li className="text-xs font-normal text-black/70 cursor-pointer hover:text-black">
              <a href="#locations">Locations</a>
            </li>
            <li className="text-xs font-normal text-black/70 cursor-pointer hover:text-black">
              <a href="#contactus">Contact Us</a>
            </li>
          </ul>
        </nav>

        <div className="flex gap-6">
          <Button>Login</Button>
          <Button variant="secondary">Register</Button>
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
