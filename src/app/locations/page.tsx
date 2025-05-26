import ProductHero from "@/modules/Products/ProductHero";
import HeroImage from "public/locations/hero-image.png";
import HeroDarkImage from "public/locations/hero-dark.png";
import PremiumQuality from "@/modules/Locations/PremiumQuality";
import Location from "./Location";
import SearchLocation from "@/modules/Locations/SearchLocation";

const africa = [
  { name: "Algeria", flag: "ALG", number: "648,185" },
  { name: "Angola", flag: "ANG", number: "156,111" },
  { name: "Benin", flag: "BEN", number: "617,181" },
  { name: "Botswana", flag: "BOT", number: "159,018" },
  { name: "Burkina Faso", flag: "BUR", number: "1,593,005" },
  { name: "Burundi", flag: "BURU", number: "351,067" },
  { name: "Cameroon", flag: "CAM", number: "677,162" },
  { name: "Central African Republic", flag: "AF", number: "85,761" },
  // { name: "Chad", flag: "CA", number: "2,491,064" },
  { name: "Democratic Republic of the Congo", flag: "DRC", number: "683,195" },
  { name: "Djibouti", flag: "DJI", number: "1,742,016" },
  { name: "Egypt", flag: "EGY", number: "51,662" },
  { name: "Equatorial Guinea", flag: "EQUA", number: "648,185" },
  { name: "Eritrea", flag: "ERI", number: "156,111" },
  { name: "Ethiopia", flag: "ETH", number: "617,181" },
  { name: "Gabon", flag: "GAB", number: "159,018" },
  { name: "Gambia", flag: "GAM", number: "1,593,005" },
  { name: "Ghana", flag: "GHA", number: "351,067" },
  // { name: "Guinea", flag: "FR", number: "677,162" },
  { name: "Guinea Bissau", flag: "GUI", number: "85,761" },
  { name: "Ivory Coast", flag: "IV", number: "2,491,064" },
  { name: "Kenya", flag: "KEN", number: "683,195" },
  { name: "Lesotho", flag: "LET", number: "1,742,016" },
  { name: "Liberia", flag: "LIBR", number: "51,662" },
  { name: "Libya", flag: "LIB", number: "1,742,016" },
  { name: "Madagascar", flag: "MAD", number: "51,662" },
  { name: "Malawi", flag: "MAL", number: "648,185" },
  { name: "Mali", flag: "MA", number: "156,111" },
  { name: "Mauritania", flag: "MART", number: "617,181" },
  { name: "Morocco", flag: "MORC", number: "159,018" },
  { name: "Mozambique", flag: "MOZ", number: "1,593,005" },
  { name: "Namibia", flag: "NAM", number: "351,067" },
  { name: "Niger", flag: "NIG", number: "677,162" },
  { name: "Nigeria", flag: "NIGE", number: "85,761" },
  { name: "Republic of Congo", flag: "RCO", number: "2,491,064" },
  { name: "Rwanda", flag: "RW", number: "683,195" },
  { name: "Senegal", flag: "SEN", number: "1,742,016" },
  { name: "Sierra Leone", flag: "SIL", number: "51,662" },
  { name: "Somalia", flag: "SOM", number: "51,662" },
  // { name: "Somaliland", flag: "KR", number: "1,742,016" },
  { name: "South Africa", flag: "SAF", number: "51,662" },
  { name: "South Sudan", flag: "SS", number: "648,185" },
  { name: "Sudan", flag: "SU", number: "156,111" },
  // { name: "Swaziland", flag: "CA", number: "617,181" },
  { name: "Tanzania", flag: "TANZ", number: "159,018" },
  { name: "Togo", flag: "TOGO", number: "1,593,005" },
  { name: "Tunisia", flag: "TUN", number: "351,067" },
  { name: "Uganda", flag: "UG", number: "677,162" },
  { name: "Zambia", flag: "ZAM", number: "85,761" },
  { name: "Zimbabwe", flag: "ZIM", number: "683,195" },
];

const asia = [
  { name: "Afghanistan", flag: "AFG", number: "648,185" },
  { name: "Armenia", flag: "ARM", number: "156,111" },
  { name: "Azerbaijan", flag: "AZ", number: "617,181" },
  { name: "Bangladesh", flag: "BAN", number: "159,018" },
  { name: "Bhutan", flag: "BHU", number: "1,593,005" },
  { name: "Brunei", flag: "BRU", number: "351,067" },
  { name: "Cambodia", flag: "CAMB", number: "677,162" },
  { name: "China", flag: "CHI", number: "85,761" },
  { name: "East Timor", flag: "EAS", number: "2,491,064" },
  { name: "Hong Kong", flag: "HON", number: "683,195" },
  { name: "India", flag: "IND", number: "1,742,016" },
  { name: "Indonesia", flag: "IN", number: "51,662" },
  { name: "Iran", flag: "IR", number: "648,185" },
  { name: "Iraq", flag: "IRQ", number: "156,111" },
  { name: "Israel", flag: "IS", number: "159,018" },
  { name: "Japan", flag: "JP", number: "1,593,005" },
  { name: "Jordan", flag: "JOR", number: "351,067" },
  { name: "Kazakhstan", flag: "KAZ", number: "677,162" },
  { name: "Kuwait", flag: "KU", number: "85,761" },
  { name: "Kyrgyzstan", flag: "KG", number: "2,491,064" },
  { name: "Laos", flag: "LA", number: "683,195" },
  { name: "Lebanon", flag: "LEB", number: "1,742,016" },
  { name: "Malaysia", flag: "MAY", number: "51,662" },
  { name: "Maldives", flag: "MALD", number: "648,185" },
  { name: "Mongolia", flag: "MONG", number: "156,111" },
  { name: "Myanmar", flag: "MYA", number: "51,662" },
  { name: "Nepal", flag: "NEP", number: "648,185" },
  { name: "Oman", flag: "OM", number: "156,111" },
  { name: "Pakistan", flag: "PAK", number: "159,018" },
  { name: "Palestine", flag: "PAL", number: "1,593,005" },
  { name: "Philippines", flag: "PHI", number: "351,067" },
  { name: "Qatar", flag: "QA", number: "677,162" },
  { name: "Saudi Arabia", flag: "SARB", number: "85,761" },
  { name: "Singapore", flag: "SING", number: "2,491,064" },
  { name: "South Korea", flag: "SK", number: "683,195" },
  { name: "Sri Lanka", flag: "SL", number: "1,742,016" },
  { name: "Syria", flag: "SYR", number: "51,662" },
  // { name: "Taiwan", flag: "GB", number: "648,185" },
  { name: "Tajikistan", flag: "TAJ", number: "156,111" },
  { name: "Thailand", flag: "THAI", number: "351,067" },
  { name: "Turkey", flag: "TUR", number: "677,162" },
  { name: "Turkmenistan", flag: "TURK", number: "85,761" },
  { name: "United Arab Emirates", flag: "UAE", number: "2,491,064" },
  { name: "Uzbakistan", flag: "UZ", number: "683,195" },
  { name: "Vietnam", flag: "VI", number: "1,742,016" },
  { name: "Yemen", flag: "YE", number: "51,662" },
];

const europe = [
  { name: "Albania", flag: "ALB", number: "648,185" },
  { name: "Andorra", flag: "AND", number: "156,111" },
  { name: "Austria", flag: "AUS", number: "617,181" },
  { name: "Belarus", flag: "BEL", number: "159,018" },
  { name: "Belgium", flag: "BELG", number: "1,593,005" },
  { name: "Bosnia and Herzegovina", flag: "BOS", number: "351,067" },
  { name: "Bulgaria", flag: "BUL", number: "677,162" },
  { name: "Croatia", flag: "CRO", number: "85,761" },
  { name: "Cyprus", flag: "CYP", number: "2,491,064" },
  { name: "Czech Republic", flag: "CZE", number: "683,195" },
  { name: "Denmark", flag: "DEN", number: "1,742,016" },
  { name: "Estonia", flag: "EST", number: "51,662" },
  { name: "Finland", flag: "FIN", number: "648,185" },
  { name: "France", flag: "FR", number: "156,111" },
  { name: "Germany", flag: "DU", number: "159,018" },
  { name: "Gibraltar", flag: "GIB", number: "1,593,005" },
  { name: "Greece", flag: "GR", number: "351,067" },
  { name: "Hungray", flag: "HUN", number: "677,162" },
  { name: "Iceland", flag: "ICE", number: "85,761" },
  { name: "Ireland", flag: "IRE", number: "2,491,064" },
  { name: "Italy", flag: "IT", number: "683,195" },
  { name: "Latvia", flag: "LAT", number: "1,742,016" },
  { name: "Liechtenstein", flag: "LIE", number: "51,662" },
  { name: "Lithuania", flag: "LITH", number: "648,185" },
  { name: "Luxembourg", flag: "LUX", number: "156,111" },
  { name: "Macedonia", flag: "MAC", number: "51,662" },
  { name: "Malta", flag: "MALT", number: "648,185" },
  { name: "Moldova", flag: "MOLD", number: "156,111" },
  { name: "Monaco", flag: "MONC", number: "159,018" },
  { name: "Montenegro", flag: "MOG", number: "1,593,005" },
  { name: "Netherlands", flag: "NETH", number: "351,067" },
  // { name: "Northern Cyprus", flag: "FR", number: "677,162" },
  { name: "Norway", flag: "NOR", number: "85,761" },
  { name: "Poland", flag: "PO", number: "2,491,064" },
  { name: "Portugal", flag: "POR", number: "683,195" },
  { name: "Romania", flag: "ROM", number: "1,742,016" },
  { name: "Russia", flag: "RUS", number: "51,662" },
  { name: "San Marino", flag: "SANM", number: "648,185" },
  { name: "Serbia", flag: "SERB", number: "156,111" },
  { name: "Slovakia", flag: "SLK", number: "351,067" },
  { name: "Slovenia", flag: "SLN", number: "677,162" },
  { name: "Spain", flag: "SP", number: "85,761" },
  { name: "Sweden", flag: "SW", number: "2,491,064" },
  { name: "Switzerland", flag: "SWZ", number: "683,195" },
  { name: "Ukraine", flag: "UKR", number: "1,742,016" },
  { name: "United Kingdom", flag: "GB", number: "51,662" },
];

const northAmerica = [
  { name: "Bahamas", flag: "BAH", number: "648,185" },
  { name: "Belize", flag: "BELI", number: "156,111" },
  { name: "Bermuda", flag: "BER", number: "617,181" },
  { name: "Canada", flag: "CA", number: "159,018" },
  { name: "Costa Rica", flag: "COST", number: "1,593,005" },
  { name: "Cuba", flag: "CUB", number: "351,067" },
  { name: "Dominican Republic", flag: "DOM", number: "677,162" },
  { name: "El Salvador", flag: "EL", number: "85,761" },
  { name: "Greenland", flag: "GRE", number: "2,491,064" },
  { name: "Guatemala", flag: "GUA", number: "683,195" },
  { name: "Haiti", flag: "HAI", number: "1,742,016" },
  { name: "Honduras", flag: "HOND", number: "51,662" },
  { name: "Jamaica", flag: "JAM", number: "648,185" },
  { name: "Mexico", flag: "MEX", number: "156,111" },
  { name: "Nicaragua", flag: "NIC", number: "159,018" },
  { name: "Panama", flag: "PAN", number: "1,593,005" },
  { name: "Puerto Rico", flag: "PUER", number: "351,067" },
  { name: "Trinidad And Tobago", flag: "TT", number: "677,162" },
  { name: "United States", flag: "US", number: "85,761" },
];

const oceania = [
  { name: "Australia", flag: "AU", number: "648,185" },
  { name: "Fiji", flag: "FI", number: "156,111" },
  { name: "New Caledonia", flag: "NC", number: "617,181" },
  { name: "New Zealand", flag: "NZ", number: "159,018" },
  { name: "Papua New Guinea", flag: "PAP", number: "1,593,005" },
  { name: "Solomon Islands", flag: "SOL", number: "351,067" },
];

const southAmerica = [
  { name: "Argentina", flag: "ARG", number: "648,185" },
  { name: "Bolivia", flag: "BOL", number: "156,111" },
  { name: "Brazil", flag: "BR", number: "617,181" },
  { name: "Chile", flag: "CHIL", number: "159,018" },
  { name: "Colombia", flag: "COL", number: "1,593,005" },
  { name: "Ecuador", flag: "ECU", number: "351,067" },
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
