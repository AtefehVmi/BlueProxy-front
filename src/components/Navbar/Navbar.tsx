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
                  "text-sm font-normal text-black hover:text-black/70",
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
            <li className="text-sm font-normal text-black cursor-pointer hover:text-black/70">
              <a href="#pricing">Pricing</a>
            </li>
            <li className="text-sm font-normal text-black cursor-pointer hover:text-black/70">
              <a href="#locations">Locations</a>
            </li>
            <li className="text-sm font-normal text-black cursor-pointer hover:text-black/70">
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
