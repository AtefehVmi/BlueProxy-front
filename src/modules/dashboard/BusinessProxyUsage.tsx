import TextSm from "@/components/Typography/TextSm";
import TravelIcon from "public/icons/travel-icon.svg";
import PriceIcon from "public/icons/price-icon.svg";
import AdIcon from "public/icons/ad-icon.svg";
import BrandIcon from "public/icons/brand-icon.svg";
import AltDataIcon from "public/icons/alt-data-icon.svg";
import ShiledIcon from "public/icons/threatProtection-icon.svg";
import MonitorIcon from "public/icons/monitor-icon.svg";
import FoodDeliveryIcon from "public/icons/delivery-icon.svg";
import EmailIcon from "public/icons/email-icon.svg";
import cn from "@/utils/cn";
import TextXs from "@/components/Typography/TextXs";
import Image from "next/image";
import Ellipse from "public/ellipse.png";

const businessUsages = [
  { title: "Travel Aggregation", icon: TravelIcon },
  { title: "Price Comparison", icon: PriceIcon },
  { title: "Ad Verification", icon: AdIcon },
  { title: "Brand Protection", icon: BrandIcon },
  { title: "Alternative Data", icon: AltDataIcon },
  { title: "Threat  Intelligence", icon: ShiledIcon },
  { title: "Website Monitoring", icon: MonitorIcon },
  { title: "Food Delivery Data", icon: FoodDeliveryIcon },
  { title: "Email Protection", icon: EmailIcon },
];

const BusinessProxyUsage = () => {
  const firstRow = businessUsages.slice(0, 5);
  const secondRow = businessUsages.slice(5, 9);

  return (
    <div className="relative max-w-1512 mx-auto">
      <Image src={Ellipse} className="absolute -z-10 -top-40 left-0" alt="" />
      <div className="max-w-[820px] mx-auto">
        <h2 className="text-3xl font-medium text-center">
          How Businesses Leverage Our Proxies
        </h2>
        <TextSm className="mt-3 text-black/70 text-center">
          Tailored use cases for projects of any size and scope
        </TextSm>

        <div className="mt-10">
          <div className="flex flex-wrap md:flex-nowrap gap-23">
            {firstRow.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "rounded-md border border-border-gray shadow-feature-card backdrop-blur",
                  "flex items-center px-3 py-2 gap-3 whitespace-nowrap"
                )}
              >
                <Image src={item.icon} alt="" />
                <TextXs>{item.title}</TextXs>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap md:flex-nowrap gap-23 mt-6 lg:mx-[67px]">
            {secondRow.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "rounded-md border border-border-gray shadow-feature-card backdrop-blur",
                  "flex items-center px-3 py-2 gap-3 whitespace-nowrap"
                )}
              >
                <Image src={item.icon} alt="" />
                <TextXs>{item.title}</TextXs>
              </div>
            ))}
          </div>

          <p className="text-10 font-medium text-lightBlue mt-4 text-center">
            AND MORE ...
          </p>
        </div>
      </div>
    </div>
  );
};
export default BusinessProxyUsage;
