import BusinessProxyUsage from "@/modules/dashboard/BusinessProxyUsage";
import DashboardSignIn from "@/modules/dashboard/DashboardSignIn";
import Locations from "@/modules/dashboard/Locations";
import ContactUs from "@/modules/Products/ContactUs";
import ProductDesc from "@/modules/Products/ProductDesc";
import ProductHero from "@/modules/Products/ProductHero";
import ProxyPlans from "@/modules/Products/ProxyPlans";
import Trust from "@/modules/Products/Trust";
import WhyThisProxy from "@/modules/Products/WhyThisProxy";
import ResidentialImage from "public/products/proxy-dashboard.png";
import RotatingImage from "public/products/rotating.jpg";

const RotatingResiPage = () => {
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <ProductHero
        title="Residential Proxies: The Ultimate Guide to Anonymous Browsing"
        desc="Leverage Real IP Addresses for Seamless, Undetectable Web Scraping & Automation"
        image={ResidentialImage}
      />
      <div className="py-9"></div>
      <ProductDesc
        title="What is Residential Proxy?"
        desc="Our residential proxy network offers over 15M IPs with an average ping under 15ms, making it one of the fastest and most versatile solutions. Explore the many use cases we support below."
        texts={[
          "It uses IP addresses assigned to actual homeowners.",
          "These IPs are tied to a physical location (like someone's home).",
          "They appear legitimate to websites, since they look like regular users browsing the web.",
        ]}
      />
      <Locations
        bgTexture={true}
        title="Residential Proxy Locations"
        btnText="All Available Location"
      />
      <div className="py-52"></div>
      <ProxyPlans title="Buy Residential Proxy Bandwidth" />
      <div className="py-28"></div>
      <WhyThisProxy />
      <div className="py-28"></div>
      <BusinessProxyUsage bgTexture={false} />
      <div className="py-20"></div>
      <ContactUs />
      <div className="py-20"></div>
      <Trust title="ThrustWorthy Residential Proxy" />
      <div className="py-20"></div>
      <div className="max-w-[1352px] mx-auto h-px bg-lightBlue5 mb-14"></div>
      <DashboardSignIn
        chevron={false}
        image={RotatingImage}
        btnLink=""
        btnText="Buy now"
        title="A Refreshed, Easy-to-Use Purchase Residential Proxy"
      />
    </div>
  );
};
export default RotatingResiPage;
