import ProductHero from "@/modules/Products/ProductHero";
import HeroImage from "public/locations/hero-image.png";
import HeroDarkImage from "public/locations/hero-dark.png";
import PremiumQuality from "@/modules/Locations/PremiumQuality";
import Location from "./Location";
import Trust from "@/modules/Products/Trust";
import SearchLocation from "@/modules/Locations/SearchLocation";

const Locations = () => {
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <ProductHero
        darkImage={HeroDarkImage}
        firstBtnText="Buy Now"
        firstBtnUrl="https://dashboard.beyondproxy.io"
        secBtnText="Top Location"
        secBtnUrl="https://dashboard.beyondproxy.io"
        image={HeroImage}
        title="Master the Power of Proxy Locations"
        desc="Choose the right geographic IP to unlock content, boost performance, and stay undetected worldwide."
      />
      <div className="py-9"></div>
      <PremiumQuality />
      <div className="py-6"></div>
      <SearchLocation />
      <div className="py-16"></div>
      <Location
        bgTexture={true}
        location="Asia"
        btnUrl=""
        locations={[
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
        ]}
      />
      <div className="py-20"></div>
      <Location
        location="Europe"
        btnUrl=""
        locations={[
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
        ]}
      />
      <div className="py-20"></div>
      <Location
        bgTexture={true}
        location="South America"
        btnUrl=""
        locations={[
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
        ]}
      />
      <div className="py-12"></div>
      <div className="max-w-[1352px] mx-auto h-px bg-lightBlue5 dark:bg-dark-200 mb-24"></div>
      <Trust title="ThrustWorthy ISP Proxy" />
      <div className="max-w-[1352px] mx-auto h-px bg-lightBlue5 dark:bg-dark-200 my-24"></div>
    </div>
  );
};
export default Locations;
