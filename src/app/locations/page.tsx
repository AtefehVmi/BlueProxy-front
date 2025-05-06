import ProductHero from "@/modules/Products/ProductHero";
import HeroImage from "public/locations/hero-image.png";
import HeroDarkImage from "public/locations/hero-dark.png";
import PremiumQuality from "@/modules/Locations/PremiumQuality";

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
    </div>
  );
};
export default Locations;
