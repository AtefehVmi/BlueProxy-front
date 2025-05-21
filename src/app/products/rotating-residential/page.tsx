import BusinessProxyUsage from "@/modules/dashboard/BusinessProxyUsage";
import DashboardSignIn from "@/modules/dashboard/DashboardSignIn";
import Locations from "@/modules/dashboard/Locations";
import ContactUs from "@/modules/Products/ContactUs";
import ProductDesc from "@/modules/Products/ProductDesc";
import ProductHero from "@/modules/Products/ProductHero";
import ProxyPlans from "@/modules/Products/ProxyPlans";
import Trust from "@/modules/Products/Trust";
import WhyThisProxy from "@/modules/Products/WhyThisProxy";
import ResidentialImage from "public/products/rotating-light.png";
import ResidentialImageDark from "public/products/rotating-dark.png";
import RotatingImage from "public/products/rotating-dash.png";
import RotatingImageDark from "public/products/rotating-dash-dark.png";
import RotatingImage1 from "public/products/rotating-first.png";
import RotatingImage2 from "public/products/rotating-second.png";
import RotatingImage3 from "public/products/rotating-third.png";
import RotatingImageDark1 from "public/products/rotating-first-dark.png";
import RotatingImageDark2 from "public/products/rotating-second-dark.png";
import RotatingImageDark3 from "public/products/rotating-third-dark.png";
import ShieldIcon from "public/icons/shield.svg";
import BotsIcon from "public/icons/bots.svg";
import GeoIcon from "public/icons/geo.svg";

const RotatingResiPage = () => {
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <ProductHero
        darkImage={ResidentialImageDark}
        firstBtnText="Buy Now"
        firstBtnUrl="https://dashboard.beyondproxy.io"
        secBtnText="Pricing"
        secBtnUrl="https://dashboard.beyondproxy.io"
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
      <ProxyPlans
        plans={[
          {
            plan: "1 GB",
            perPlan: "$3.50",
            tag: "/Price Per GB",
            bookmark: true,
            desc: "Residential proxies are IP addresses provided by Internet Service Providers to homeowners.",
            totalPrice: 3.5,
          },
          {
            plan: "5 GB",
            perPlan: "$3.50",
            tag: "/Price Per GB",
            bookmark: false,
            desc: "Residential proxies are IP addresses provided by Internet Service Providers to homeowners.",
            totalPrice: 12.5,
          },
          {
            bookmark: false,
            plan: "10 GB",
            perPlan: "$3.50",
            tag: "/Price Per GB",
            desc: "Residential proxies are IP addresses provided by Internet Service Providers to homeowners.",
            totalPrice: 20.5,
          },
        ]}
        title="Buy Residential Proxy Bandwidth"
      />
      <div className="py-28"></div>
      <WhyThisProxy
        tabs={[
          {
            id: 0,
            image: RotatingImage1,
            darkImage: RotatingImageDark1,
            icon: ShieldIcon,
            title: "Avoid Detection & Bans",
            features: [
              "Websites are smart—they can often detect and block data center proxies.",
              "Residential proxies look like normal user traffic, so you’re way less likely to get blocked.",
              "Ideal for sensitive tasks like automation, scraping, or managing multiple accounts.",
            ],
          },
          {
            id: 1,
            image: RotatingImage2,
            darkImage: RotatingImageDark2,
            icon: BotsIcon,
            title: "Better for Bots & Automation",
            features: [
              "If you're using bots (for sneakers, tickets, social media, etc.), residential proxies mimic real user behavior",
              "This keeps your bots from being flagged, which is crucial for scaling operations safely.",
            ],
          },
          {
            id: 2,
            image: RotatingImage3,
            darkImage: RotatingImageDark3,
            icon: GeoIcon,
            title: "Bypass Geo-Restrictions",
            features: [
              "Want to access a site or content only available in a certain country? Residential proxies can make it look like you're browsing from anywhere in the world.",
              "Common use cases: streaming services, price comparisons, ad testing, and more.",
            ],
          },
        ]}
        title="why should we use residential proxy?"
        desc="Great question! Using a residential proxy gives you a serious edge when
        it comes to privacy, access, and avoiding detection. Here's a
        deeper look at why you’d want to use one:"
      />
      <div className="py-28"></div>
      <BusinessProxyUsage bgTexture={false} />
      <div className="py-20"></div>
      <ContactUs />
      <div className="py-20"></div>
      <Trust title="ThrustWorthy Residential Proxy" />
      <div className="py-20"></div>
      <div className="max-w-[1352px] mx-auto h-px bg-lightBlue5 dark:bg-dark-200 mb-14"></div>
      <DashboardSignIn
        darkImage={RotatingImageDark}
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
