"use client";
import { useTheme } from "next-themes";
import MoonIcon from "public/icons/moon-icon.svg";
import SunIcon from "public/icons/sun-icon.svg";
import Button from "./Button";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <Button
      variant="secondary"
      className="w-fit p-3"
      onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
    >
      {mounted ? (
        currentTheme === "dark" ? (
          <Image src={MoonIcon} alt="icon" />
        ) : (
          <Image src={SunIcon} alt="icon" />
        )
      ) : null}
    </Button>
  );
}
