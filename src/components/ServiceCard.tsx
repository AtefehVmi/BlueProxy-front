import Image, { StaticImageData } from "next/image";
import React from "react";
import TextXs from "./Typography/TextXs";
import cn from "@/utils/cn";

type Props = {
  title: string;
  desc: string;
  Icon: StaticImageData;
  className?: string;
};

const ServiceCard: React.FC<Props> = ({ title, desc, Icon, className }) => {
  return (
    <div className="bg-white dark:bg-dark-200 border border-border-gray/70 dark:border-border-gray/20 rounded-lg p-3 min-w-[269px] w-full">
      <div
        className={cn(
          className,
          "rounded-md h-7 w-7",
          "flex items-center justify-center"
        )}
      >
        <Image src={Icon} alt="" />
      </div>
      <TextXs className="font-medium text-black dark:text-white mt-3 text-left">
        {title}
      </TextXs>
      <p className="mt-2 text-[10px] text-grey3 text-left">{desc}</p>
    </div>
  );
};
export default ServiceCard;
