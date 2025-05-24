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
          price={2.0}
          startAt=""
          desc="Rotate through pools of real-home IPs to stay undetected and avoid blocks."
          useCases={["Live Monitoring", "Data Scraping"]}
          link="https://dashboard.beyondproxy.io/rotating-residential/purchase"
        />
        <ProxyCard
          icon={IspIcon}
          proxyName="ISP Proxies"
          price={6}
          startAt=""
          desc="Assign static, ISP-backed IP addresses for stable, long-term connections."
          useCases={["Account Management", "Brand Protection"]}
          link="https://dashboard.beyondproxy.io/isp-proxies/purchase"
        />
        <ProxyCard
          icon={DatacenterIcon}
          proxyName="Datacenter Proxies"
          price={3.6}
          startAt=""
          desc="Leverage high-speed, low-latency IPs hosted in Tier-1 datacenters."
          useCases={["High Volume Scraping", "Low-Latency Bots"]}
          link="https://dashboard.beyondproxy.io/datacenter-proxies/purchase"
        />
      </div>
    </div>
  );
};
export default Proxies;
