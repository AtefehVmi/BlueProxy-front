"use client";

import InputText from "@/components/InputText";
import Image from "next/image";
import SearchIcon from "public/icons/search.svg";
import SearchDarkIcon from "public/icons/search-dark.svg";
import FoundLocations from "./FoundLocations";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const SearchLocation = ({
  locations,
}: {
  locations: {
    flag: string;
    name: string;
    number: string;
  }[];
}) => {
  const [searchedCountry, setSearchedCountry] = useState("");
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  const filteredLocations = searchedCountry
    ? locations.filter((loc) =>
        loc.name.toLowerCase().includes(searchedCountry.toLowerCase())
      )
    : [];

  return (
    <div className="max-w-[868px] mx-auto">
      <InputText
        label="All Location"
        type="search"
        startAdornment={
          <Image
            src={
              mounted
                ? currentTheme === "dark"
                  ? SearchDarkIcon
                  : SearchIcon
                : null
            }
            alt=""
          />
        }
        placeholder="Search locations"
        value={searchedCountry}
        onChange={(e) => setSearchedCountry(e.target.value)}
      />

      {filteredLocations[0] && (
        <FoundLocations locations={[]} location={filteredLocations[0]} />
      )}
    </div>
  );
};

export default SearchLocation;
