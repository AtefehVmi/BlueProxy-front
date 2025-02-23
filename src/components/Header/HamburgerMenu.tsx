import cn from "@/utils/cn";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import LogoIcon from "public/logo.svg";
import MenuIcon from "public/icons/menu-icon.svg";
import Button from "../Button";

interface HamburgerMenuProps {
  setCloseMenu: () => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ setCloseMenu }) => {
  return (
    <div
      className={cn(
        "bg-white h-screen border-b border-border-gray-2 w-screen",
        "flex flex-col justify-between z-50 absolute left-0 top-0 px-3 py-5"
      )}
    >
      <div>
        <div className="flex justify-between items-center">
          <Link href={""}>
            <Image src={LogoIcon} alt="logo" />
          </Link>
          <button onClick={setCloseMenu}>
            <Image src={MenuIcon} alt="menu" />
          </button>
        </div>
        <div className="bg-white py-5 w-full">
          <nav>
            <ul
              className={cn(
                "flex flex-col gap-2",
                "text-sm font-normal text-black"
              )}
            >
              <li className="cursor-pointer hover:bg-black/15 py-3 rounded-lg px-2">
                Products
              </li>
              <li className="cursor-pointer hover:bg-black/15 py-3 rounded-lg px-2">
                <a href="#pricing">Pricing</a>
              </li>
              <li className="cursor-pointer hover:bg-black/15 py-3 rounded-lg px-2">
                <a href="#locations">Locations</a>
              </li>
              <li className="cursor-pointer hover:bg-black/15 py-3 rounded-lg px-2">
                <a href="#contactus">Contact Us</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="mt-5 flex gap-6">
        <Button className="w-1/2">Login</Button>
        <Button className="w-1/2" variant="secondary">
          Register
        </Button>{" "}
      </div>
    </div>
  );
};
export default HamburgerMenu;
