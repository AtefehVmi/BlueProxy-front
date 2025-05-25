import ProductHero from "@/modules/Products/ProductHero";
import HeroImage from "public/locations/hero-image.png";
import HeroDarkImage from "public/locations/hero-dark.png";
import PremiumQuality from "@/modules/Locations/PremiumQuality";
import Location from "./Location";
import SearchLocation from "@/modules/Locations/SearchLocation";

const africa = [
  { name: "Algeria", flag: "GB", number: "648,185" },
  { name: "Angola", flag: "JP", number: "156,111" },
  { name: "Benin", flag: "CA", number: "617,181" },
  { name: "Botswana", flag: "AU", number: "159,018" },
  { name: "Burkina Faso", flag: "US", number: "1,593,005" },
  { name: "Burundi", flag: "NL", number: "351,067" },
  { name: "Cameroon", flag: "FR", number: "677,162" },
  { name: "Central African Republic", flag: "IT", number: "85,761" },
  { name: "Chad", flag: "CA", number: "2,491,064" },
  { name: "Democratic Republic of the Congo", flag: "ES", number: "683,195" },
  { name: "Djibouti", flag: "KR", number: "1,742,016" },
  { name: "Egypt", flag: "SE", number: "51,662" },
  { name: "Equatorial Guinea", flag: "GB", number: "648,185" },
  { name: "Eritrea", flag: "JP", number: "156,111" },
  { name: "Ethiopia", flag: "CA", number: "617,181" },
  { name: "Gabon", flag: "AU", number: "159,018" },
  { name: "Gambia", flag: "US", number: "1,593,005" },
  { name: "Ghana", flag: "NL", number: "351,067" },
  { name: "Guinea", flag: "FR", number: "677,162" },
  { name: "Guinea Bissau", flag: "IT", number: "85,761" },
  { name: "Ivory Coast", flag: "CA", number: "2,491,064" },
  { name: "Kenya", flag: "ES", number: "683,195" },
  { name: "Lesotho", flag: "KR", number: "1,742,016" },
  { name: "Liberia", flag: "SE", number: "51,662" },
  { name: "Libya", flag: "KR", number: "1,742,016" },
  { name: "Madagascar", flag: "SE", number: "51,662" },
  { name: "Malawi", flag: "GB", number: "648,185" },
  { name: "Mali", flag: "JP", number: "156,111" },
  { name: "Mauritania", flag: "CA", number: "617,181" },
  { name: "Morocco", flag: "AU", number: "159,018" },
  { name: "Mozambique", flag: "US", number: "1,593,005" },
  { name: "Namibia", flag: "NL", number: "351,067" },
  { name: "Niger", flag: "FR", number: "677,162" },
  { name: "Nigeria", flag: "IT", number: "85,761" },
  { name: "Republic of Congo", flag: "CA", number: "2,491,064" },
  { name: "Rwanda", flag: "ES", number: "683,195" },
  { name: "Senegal", flag: "KR", number: "1,742,016" },
  { name: "Sierra Leone", flag: "SE", number: "51,662" },
  { name: "Somalia", flag: "SE", number: "51,662" },
  { name: "Somaliland", flag: "KR", number: "1,742,016" },
  { name: "South Africa", flag: "SE", number: "51,662" },
  { name: "South Sudan", flag: "GB", number: "648,185" },
  { name: "Sudan", flag: "JP", number: "156,111" },
  { name: "Swaziland", flag: "CA", number: "617,181" },
  { name: "Tanzania", flag: "AU", number: "159,018" },
  { name: "Tago", flag: "US", number: "1,593,005" },
  { name: "Tunisia", flag: "NL", number: "351,067" },
  { name: "Uganda", flag: "FR", number: "677,162" },
  { name: "Zambia", flag: "IT", number: "85,761" },
  { name: "Zimbabwe", flag: "ES", number: "683,195" },
];

const asia = [
  { name: "Afghanistan", flag: "GB", number: "648,185" },
  { name: "Armenia", flag: "JP", number: "156,111" },
  { name: "Azerbaijan", flag: "CA", number: "617,181" },
  { name: "Bangladesh", flag: "AU", number: "159,018" },
  { name: "Bhutan", flag: "US", number: "1,593,005" },
  { name: "Brunei", flag: "NL", number: "351,067" },
  { name: "Cambodia", flag: "FR", number: "677,162" },
  { name: "China", flag: "IT", number: "85,761" },
  { name: "East Timor", flag: "CA", number: "2,491,064" },
  { name: "Hong Kong", flag: "ES", number: "683,195" },
  { name: "India", flag: "KR", number: "1,742,016" },
  { name: "Indonesia", flag: "SE", number: "51,662" },
  { name: "Iran", flag: "GB", number: "648,185" },
  { name: "Iraq", flag: "JP", number: "156,111" },
  { name: "Israel", flag: "AU", number: "159,018" },
  { name: "Japan", flag: "US", number: "1,593,005" },
  { name: "Jordan", flag: "NL", number: "351,067" },
  { name: "Kazakhstan", flag: "FR", number: "677,162" },
  { name: "Kuwait", flag: "IT", number: "85,761" },
  { name: "Kyrgyzstan", flag: "CA", number: "2,491,064" },
  { name: "Laos", flag: "ES", number: "683,195" },
  { name: "Lebanon", flag: "KR", number: "1,742,016" },
  { name: "Malaysia", flag: "SE", number: "51,662" },
  { name: "Maldives", flag: "GB", number: "648,185" },
  { name: "Mongolia", flag: "JP", number: "156,111" },
  { name: "Myanmar", flag: "SE", number: "51,662" },
  { name: "Nepal", flag: "GB", number: "648,185" },
  { name: "Oman", flag: "JP", number: "156,111" },
  { name: "Pakistan", flag: "AU", number: "159,018" },
  { name: "Palestine", flag: "US", number: "1,593,005" },
  { name: "Philippines", flag: "NL", number: "351,067" },
  { name: "Qatar", flag: "FR", number: "677,162" },
  { name: "Saudi Arabia", flag: "IT", number: "85,761" },
  { name: "Singapore", flag: "CA", number: "2,491,064" },
  { name: "South Korea", flag: "ES", number: "683,195" },
  { name: "Sri Lanka", flag: "KR", number: "1,742,016" },
  { name: "Syria", flag: "SE", number: "51,662" },
  { name: "Taiwan", flag: "GB", number: "648,185" },
  { name: "Tajikistan", flag: "JP", number: "156,111" },
  { name: "Thailand", flag: "NL", number: "351,067" },
  { name: "Turkey", flag: "FR", number: "677,162" },
  { name: "Turkmenistan", flag: "IT", number: "85,761" },
  { name: "United Arab Emirates", flag: "CA", number: "2,491,064" },
  { name: "Uzbakistan", flag: "ES", number: "683,195" },
  { name: "Vietnam", flag: "KR", number: "1,742,016" },
  { name: "Yemen", flag: "SE", number: "51,662" },
];

const europe = [
  { name: "Albania", flag: "GB", number: "648,185" },
  { name: "Andorra", flag: "JP", number: "156,111" },
  { name: "Austria", flag: "CA", number: "617,181" },
  { name: "Belarus", flag: "AU", number: "159,018" },
  { name: "Belgium", flag: "US", number: "1,593,005" },
  { name: "Bosnia and Herzegovina", flag: "NL", number: "351,067" },
  { name: "Bulgaria", flag: "FR", number: "677,162" },
  { name: "Croatia", flag: "IT", number: "85,761" },
  { name: "Cyprus", flag: "CA", number: "2,491,064" },
  { name: "Czech Republic", flag: "ES", number: "683,195" },
  { name: "Denmark", flag: "KR", number: "1,742,016" },
  { name: "Estonia", flag: "SE", number: "51,662" },
  { name: "Finland", flag: "GB", number: "648,185" },
  { name: "France", flag: "JP", number: "156,111" },
  { name: "Germany", flag: "AU", number: "159,018" },
  { name: "Gibraltar", flag: "US", number: "1,593,005" },
  { name: "Greece", flag: "NL", number: "351,067" },
  { name: "Hungray", flag: "FR", number: "677,162" },
  { name: "Iceland", flag: "IT", number: "85,761" },
  { name: "Ireland", flag: "CA", number: "2,491,064" },
  { name: "Italy", flag: "ES", number: "683,195" },
  { name: "Latvia", flag: "KR", number: "1,742,016" },
  { name: "Liechtenstein", flag: "SE", number: "51,662" },
  { name: "Lithuania", flag: "GB", number: "648,185" },
  { name: "Luxembourg", flag: "JP", number: "156,111" },
  { name: "Macedonia", flag: "SE", number: "51,662" },
  { name: "Malta", flag: "GB", number: "648,185" },
  { name: "Moldova", flag: "JP", number: "156,111" },
  { name: "Monaco", flag: "AU", number: "159,018" },
  { name: "Montenegro", flag: "US", number: "1,593,005" },
  { name: "Netherlands", flag: "NL", number: "351,067" },
  { name: "Northern Cyprus", flag: "FR", number: "677,162" },
  { name: "Norway", flag: "IT", number: "85,761" },
  { name: "Poland", flag: "CA", number: "2,491,064" },
  { name: "Portugal", flag: "ES", number: "683,195" },
  { name: "Romania", flag: "KR", number: "1,742,016" },
  { name: "Russia", flag: "SE", number: "51,662" },
  { name: "San Marino", flag: "GB", number: "648,185" },
  { name: "Serbia", flag: "JP", number: "156,111" },
  { name: "Slovakia", flag: "NL", number: "351,067" },
  { name: "Slovenia", flag: "FR", number: "677,162" },
  { name: "Spain", flag: "IT", number: "85,761" },
  { name: "Sweden", flag: "CA", number: "2,491,064" },
  { name: "Switzerland", flag: "ES", number: "683,195" },
  { name: "Ukraine", flag: "KR", number: "1,742,016" },
  { name: "United Kingdom", flag: "SE", number: "51,662" },
];

const northAmerica = [
  { name: "Bahamas", flag: "GB", number: "648,185" },
  { name: "Belize", flag: "JP", number: "156,111" },
  { name: "Bermuda", flag: "CA", number: "617,181" },
  { name: "Canada", flag: "AU", number: "159,018" },
  { name: "Costa Rica", flag: "US", number: "1,593,005" },
  { name: "Cuba", flag: "NL", number: "351,067" },
  { name: "Dominican Republic", flag: "FR", number: "677,162" },
  { name: "El Salvador", flag: "IT", number: "85,761" },
  { name: "Greenland", flag: "CA", number: "2,491,064" },
  { name: "Guatemala", flag: "ES", number: "683,195" },
  { name: "Haiti", flag: "KR", number: "1,742,016" },
  { name: "Honduras", flag: "SE", number: "51,662" },
  { name: "Jamaica", flag: "GB", number: "648,185" },
  { name: "Mexico", flag: "JP", number: "156,111" },
  { name: "Nicaragua", flag: "AU", number: "159,018" },
  { name: "Panama", flag: "US", number: "1,593,005" },
  { name: "Puerto Rico", flag: "NL", number: "351,067" },
  { name: "Trinidad And Tobago", flag: "FR", number: "677,162" },
  { name: "United States", flag: "IT", number: "85,761" },
];

const oceania = [
  { name: "Australia", flag: "GB", number: "648,185" },
  { name: "Fiji", flag: "JP", number: "156,111" },
  { name: "New Caledonia", flag: "CA", number: "617,181" },
  { name: "New Zealand", flag: "AU", number: "159,018" },
  { name: "Papua New Guinea", flag: "US", number: "1,593,005" },
  { name: "Solomon Islands", flag: "NL", number: "351,067" },
];

const southAmerica = [
  { name: "Argentina", flag: "GB", number: "648,185" },
  { name: "Bolivia", flag: "JP", number: "156,111" },
  { name: "Brazil", flag: "CA", number: "617,181" },
  { name: "Chile", flag: "AU", number: "159,018" },
  { name: "Colombia", flag: "US", number: "1,593,005" },
  { name: "Ecuador", flag: "NL", number: "351,067" },
];

const allLocations = [
  ...africa,
  ...asia,
  ...europe,
  ...northAmerica,
  ...oceania,
  ...southAmerica,
];

const Locations = () => {
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <ProductHero
        darkImage={HeroDarkImage}
        firstBtnText="Buy Now"
        firstBtnUrl="https://dashboard.beyondproxy.io"
        secBtnText="Pricing"
        secBtnUrl="/#pricing"
        image={HeroImage}
        title="Master the Power of Proxy Locations"
        desc="Choose the right geographic IP to unlock content, boost performance, and stay undetected worldwide."
      />
      <div className="py-9"></div>
      <PremiumQuality />
      <div className="py-6"></div>
      <SearchLocation locations={allLocations} />
      <div className="py-16"></div>
      <Location
        bgTexture={true}
        location="Africa"
        btnUrl=""
        locations={africa}
      />
      <div className="py-20"></div>
      <Location location="Asia" btnUrl="" locations={asia} />
      <div className="py-20"></div>
      <Location
        bgTexture={true}
        location="Europe"
        btnUrl=""
        locations={europe}
      />
      <div className="py-20"></div>
      <Location location="North America" btnUrl="" locations={northAmerica} />
      <div className="py-20"></div>
      <Location
        bgTexture={true}
        location="Oceania"
        btnUrl=""
        locations={oceania}
      />
      <div className="py-20"></div>
      <Location location="South America" btnUrl="" locations={southAmerica} />
      <div className="py-12"></div>
    </div>
  );
};
export default Locations;
