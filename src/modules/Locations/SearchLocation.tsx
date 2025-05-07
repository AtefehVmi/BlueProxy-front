"use client";

import InputText from "@/components/InputText";
import Image from "next/image";
import SearchIcon from "public/icons/search.svg";
import SearchDarkIcon from "public/icons/search-dark.svg";
import FoundLocations from "./FoundLocations";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const locations = [
  { name: "United Kingdom", flag: "GB", number: "648,185" },
  { name: "Japan", flag: "JP", number: "156,111" },
  { name: "Canada", flag: "CA", number: "617,181" },
  { name: "Australlia", flag: "AU", number: "159,018" },
  { name: "United States", flag: "US", number: "1,593,005" },
  { name: "Netherlands", flag: "NL", number: "351,067" },
  { name: "France", flag: "FR", number: "677,162" },
  { name: "Italy", flag: "IT", number: "85,761" },
  { name: "Brazil", flag: "CA", number: "2,491,064" },
  { name: "Spain", flag: "ES", number: "683,195" },
  { name: "South Korea", flag: "KR", number: "1,742,016" },
  { name: "Sweden", flag: "SE", number: "51,662" },
];

const SearchLocation = () => {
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
        <FoundLocations location={filteredLocations[0]} />
      )}
    </div>
  );
};

export default SearchLocation;
