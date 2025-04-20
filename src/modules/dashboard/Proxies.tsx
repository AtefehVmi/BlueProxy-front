import TextSm from "@/components/Typography/TextSm";
import ProxyCard from "./ProxyCard";
import RotatingIcon from "public/icons/rotating-icon.svg";
import IspIcon from "public/icons/isp-icon.svg";
import DatacenterIcon from "public/icons/datacenter-icon.svg";

const Proxies = () => {
  return (
    <div
      id="pricing"
      className="max-w-1310 mx-auto flex flex-col lg:flex-row justify-between"
    >
      <div className="max-w-[358px] mx-auto lg:mx-0 text-center lg:text-left">
        <p className="text-10 font-medium text-lightBlue">
          Speed, Privacy, and Reach.
        </p>
        <h2 className="text-3xl font-medium mt-4">
          Secure, Fast, and Reliable Proxy Solutions
        </h2>
        <TextSm className="text-black/70 dark:text-white/70 mt-3">
          Empowering your digital needs with seamless, anonymous access to the
          web.
        </TextSm>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 lg:mt-0">
        <ProxyCard
          bookmark
          icon={RotatingIcon}
          proxyName="Rotating Residential Proxies"
          price={2.5}
          startAt=""
          desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
          useCases={["Dedicated Private Pool", "API for Stats"]}
        />
        <ProxyCard
          icon={IspIcon}
          proxyName="ISP Proxies"
          price={4}
          startAt=""
          desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
          useCases={["Brand Protection", "SERP Scraping"]}
        />
        <ProxyCard
          icon={DatacenterIcon}
          proxyName="Datacenter Proxies"
          price={3.6}
          startAt=""
          desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
          useCases={["99.9%  uptime", "High capability proxies"]}
        />
      </div>
    </div>
  );
};
export default Proxies;
