import cn from "@/utils/cn";
import ServiceCard from "./ServiceCard";
import StickyIcon from "public/icons/sticky.svg";
import StatsIcon from "public/icons/stats.svg";
import GatherIcon from "public/icons/gather.svg";
import FastICon from "public/icons/fast.svg";

const cardsData = [
  {
    Icon: FastICon,
    title: "Fastest in the Market",
    desc: "Gather data and scale quickly using a dynamic proxy network with 24/7 IP availability and 0% fail rates.",
  },
  {
    Icon: StickyIcon,
    title: "Sticky IP Sessions",
    desc: "Control your residential rotating proxy sessions with sticky IPs and adjust the IP sessions to your needs",
  },
  {
    Icon: StatsIcon,
    title: "API for Stats",
    desc: "All usage statistics are available in near real-time for retrieval via a simple API.",
  },
  {
    Icon: GatherIcon,
    title: "Gather any Data",
    desc: "Whether your use case is SEO, Social, price comparison etc, NetNut can handle any target.",
  },
];

const cardsDataSecond = [
  {
    Icon: StatsIcon,
    title: "API for Stats",
    desc: "All usage statistics are available in near real-time for retrieval via a simple API.",
  },
  {
    Icon: GatherIcon,
    title: "Gather any Data",
    desc: "Whether your use case is SEO, Social, price comparison etc, NetNut can handle any target.",
  },

  {
    Icon: FastICon,
    title: "Fastest in the Market",
    desc: "Gather data and scale quickly using a dynamic proxy network with 24/7 IP availability and 0% fail rates.",
  },

  {
    Icon: StickyIcon,
    title: "Sticky IP Sessions",
    desc: "Control your residential rotating proxy sessions with sticky IPs and adjust the IP sessions to your needs",
  },
];

const ServiceSection = ({
  className,
  containerClass,
  gradient,
}: {
  className?: string;
  containerClass?: string;
  gradient?: string;
}) => {
  return (
    <div
      className={cn(
        "relative max-w-1040 rounded-lg overflow-hidden mx-auto",
        containerClass
      )}
    >
      <div
        className={cn(
          "absolute top-20 left-0 w-24 h-80 dark:bg-services-dark",
          gradient
        )}
      ></div>
      <div
        className={cn(
          "absolute top-20 right-0 w-24 h-80 rotate-180 dark:bg-services-dark",
          gradient
        )}
      ></div>

      <div className="overflow-hidden">
        <div className="animate-scrollRight">
          <div className="flex mt-89 gap-7 -ml-32">
            {[...Array(4)].flatMap(() =>
              cardsData.map(({ Icon, title, desc }, i) => (
                <ServiceCard
                  key={`${title}-${i}-${Math.random()}`}
                  className={className}
                  Icon={Icon}
                  title={title}
                  desc={desc}
                />
              ))
            )}
          </div>

          <div className="flex gap-7 mb-16 mt-7 -ml-10">
            {[...Array(4)].flatMap(() =>
              cardsDataSecond.map(({ Icon, title, desc }, i) => (
                <ServiceCard
                  key={`bottom-${title}-${i}-${Math.random()}`}
                  className={className}
                  Icon={Icon}
                  title={title}
                  desc={desc}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ServiceSection;
