import TextSm from "@/components/Typography/TextSm";
import TabGroup from "./TabGroup";
import Image from "next/image";
import ProxyImage1 from "public/explore-proxies.png";

const tabs = [
  { id: 1, image: "", header: "Residential Proxies" },
  { id: 2, image: "", header: "ISP Proxies" },
  { id: 3, image: "", header: "Datacenter Proxies" },
];

const ExploreProxyServices = () => {
  return (
    <div className="bg-lightBlue4 p-20">
      <div className="flex flex-col items-center">
        <p className="text-10 font-medium text-lightBlue">
          Unique Proxies, Ultimate Performance
        </p>
        <h2 className="text-3xl font-medium mt-4">
          Explore Our Proxy Services
        </h2>
        <TextSm className="text-black/70 mt-3">
          Discover the unique features and benefits of each proxy solution we
          offer.
        </TextSm>

        <TabGroup className="mt-8" tabs={tabs} />
      </div>
      <div className="flex items-center justify-center mt-5">
        <Image alt="" src={ProxyImage1} quality={100} priority />
      </div>
    </div>
  );
};
export default ExploreProxyServices;
