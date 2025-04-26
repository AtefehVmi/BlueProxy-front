import ProductHero from "@/modules/Products/ProductHero";
import ResidentialImage from "public/products/proxy-dashboard.png";

const RotatingResiPage = () => {
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <ProductHero
        title="Residential Proxies: The Ultimate Guide to Anonymous Browsing"
        desc="Leverage Real IP Addresses for Seamless, Undetectable Web Scraping & Automation"
        image={ResidentialImage}
      />
      <div className="py-9"></div>
    </div>
  );
};
export default RotatingResiPage;
