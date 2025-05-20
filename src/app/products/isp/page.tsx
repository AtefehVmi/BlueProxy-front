import BusinessProxyUsage from "@/modules/dashboard/BusinessProxyUsage";
import DashboardSignIn from "@/modules/dashboard/DashboardSignIn";
import Locations from "@/modules/dashboard/Locations";
import ContactUs from "@/modules/Products/ContactUs";
import ProductDesc from "@/modules/Products/ProductDesc";
import ProductHero from "@/modules/Products/ProductHero";
import ProxyPlans from "@/modules/Products/ProxyPlans";
import Trust from "@/modules/Products/Trust";
import WhyThisProxy from "@/modules/Products/WhyThisProxy";
import IspImage from "public/products/isp-light.png";
import IspImageDark from "public/products/isp-dark.png";
import ISPImage from "public/products/isp-dash.png";
import ISPImageDark from "public/products/isp-dash-dark.png";
import ShieldIcon from "public/icons/shield.svg";
import IspImage1 from "public/products/isp-first.png";
import IspImage2 from "public/products/isp-second.png";
import IspImage3 from "public/products/isp-third.png";
import IspDarkImage1 from "public/products/isp-first-dark.png";
import IspDarkImage2 from "public/products/isp-second-dark.png";
import IspDarkImage3 from "public/products/isp-third-dark.png";
import FastIcon from "public/icons/time-fast.svg";
import MapIcon from "public/icons/marker.svg";

const IspPage = () => {
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <ProductHero
        darkImage={IspImageDark}
        firstBtnText="Buy Now"
        firstBtnUrl="https://dashboard.beyondproxy.io"
        secBtnText="Pricing"
        secBtnUrl="https://dashboard.beyondproxy.io"
        title="ISP Proxies: Unlock the Web with Static Residential Proxies"
        desc="Enjoy consistent IP addresses, real-user legitimacy, and unbeatable access to geo-restricted or protected content."
        image={IspImage}
      />
      <div className="py-9"></div>
      <ProductDesc
        title="What is ISP Proxy?"
        desc="A static residential proxy is a type of residential proxy that gives you a real residential IP address that doesn’t change over time. It combines the authenticity of a residential IP with the consistency of a static IP, which is super useful for certain tasks."
        texts={[
          "Account management: Perfect for managing social media, e-commerce, or ad accounts that require a consistent IP",
          "Avoiding re-verification: Changing IPs can trigger login alerts or bans—static IPs avoid that.",
          "Web scraping: Keep a reliable IP that isn’t flagged, ideal for long-term scraping projects.",
        ]}
      />
      <Locations
        bgTexture={true}
        title="ISP Proxy Locations"
        btnText="All Available Location"
      />
      <div className="py-52"></div>
      <ProxyPlans
        plans={[
          {
            plan: "1 Days",
            perPlan: "12 May 2025",
            tag: "/Date",
            desc: "Residential proxies are IP addresses provided by Internet Service Providers to homeowners.",
            totalPrice: 3.5,
          },
          {
            plan: "30 Days",
            perPlan: "12 May 2025",
            tag: "/Date",
            desc: "Residential proxies are IP addresses provided by Internet Service Providers to homeowners.",
            totalPrice: 12.5,
          },
          {
            plan: "60 Days",
            perPlan: "12 May 2025",
            tag: "/Date",
            desc: "Residential proxies are IP addresses provided by Internet Service Providers to homeowners.",
            totalPrice: 20.5,
          },
        ]}
        title="Buy ISP Proxy Plan"
      />
      <div className="py-28"></div>
      <WhyThisProxy
        tabs={[
          {
            id: 0,
            image: IspImage1,
            darkImage: IspDarkImage1,
            icon: ShieldIcon,
            title: "Trusted Like a Real User",
            features: [
              "The IP comes from a real ISP, so websites treat it as a legitimate residential user.",
              "Helps you bypass blocks, CAPTCHAs, and verification checks easily.",
            ],
          },
          {
            id: 1,
            image: IspImage2,
            darkImage: IspDarkImage2,
            icon: FastIcon,
            title: "Faster Than Traditional Residential Proxies",
            features: [
              "Hosted on high-speed servers, so you get residential legitimacy with datacenter-level performance.",
            ],
          },
          {
            id: 2,
            image: IspImage3,
            darkImage: IspDarkImage3,
            icon: MapIcon,
            title: "Ideal for Location-Specific Access",
            features: [
              "Want to access content as if you're in New York, London, or Tokyo? ISP proxies are geo-targeted and stable.",
            ],
          },
        ]}
        title="why should we use ISP proxy?"
        desc="Using an ISP proxy (also known as a static residential proxy from an Internet Service Provider) gives you the best of both worlds: the legitimacy of a residential IP and the speed/stability of a datacenter connection."
      />
      <div className="py-28"></div>
      <BusinessProxyUsage bgTexture={false} />
      <div className="py-20"></div>
      <ContactUs />
      <div className="py-20"></div>
      <Trust title="ThrustWorthy ISP Proxy" />
      <div className="py-20"></div>
      <div className="max-w-[1352px] mx-auto h-px bg-lightBlue5 dark:bg-dark-200 mb-14"></div>
      <DashboardSignIn
        darkImage={ISPImageDark}
        chevron={false}
        image={ISPImage}
        btnLink=""
        btnText="Buy now"
        title="A Refreshed, Easy-to-Use Purchase ISP Proxy"
      />
    </div>
  );
};
export default IspPage;
