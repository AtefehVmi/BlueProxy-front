import cn from "@/utils/cn";
import React from "react";
import TickIcon from "public/icons/blue-tick-icon.svg";
import Image from "next/image";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";

interface FeaturesCardProps {
  title: string;
  desc: string;
  features: string[];
  icon: string;
}

const FeaturesCard: React.FC<FeaturesCardProps> = ({
  title,
  desc,
  icon,
  features,
}) => {
  return (
    <div
      className={cn(
        "rounded-lg border p-3 border-border-gray dark:border-border-dark-300 shadow-feature-card",
        "bg-white/60 dark:bg-dark-200 backdrop-blur"
      )}
    >
      <div>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "rounded h-[30px] w-[30px] bg-darkBlue shadow-feature-card-icon dark:shadow-button",
              "flex items-center justify-center"
            )}
          >
            <Image src={icon} alt="" className="min-h-fit min-w-fit" />
          </span>
          <TextSm className="font-medium">{title}</TextSm>
        </div>
        <TextXs className="mt-2 text-black/70 dark:text-white/70">
          {desc}
        </TextXs>
        <div
          className={cn(
            "mt-4 bg-grey2 dark:bg-dark p-3 rounded-lg",
            "flex flex-col gap-3"
          )}
        >
          {features.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <Image alt="" src={TickIcon} />
              <TextXs className="font-medium">{item}</TextXs>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default FeaturesCard;
