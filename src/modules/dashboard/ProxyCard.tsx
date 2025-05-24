import Button from "@/components/Button";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import Image from "next/image";
import React from "react";
import BookmarkImage from "public/proxy-tag.svg";
import Link from "next/link";

interface ProxyCardProps {
  icon: string;
  proxyName: string;
  price: number;
  desc: string;
  startAt: string;
  useCases: string[];
  bookmark?: boolean;
  link?: string;
}

const ProxyCard: React.FC<ProxyCardProps> = ({
  icon,
  proxyName,
  price,
  desc,
  startAt,
  useCases,
  bookmark,
  link,
}) => {
  return (
    <div
      className={cn(
        "relative p-3 border rounded-lg shadow-feature-card border-border-gray/70 dark:border-border-dark-400 lg:max-w-[269px]"
      )}
    >
      {bookmark && (
        <Image
          src={BookmarkImage}
          alt="bookmark"
          width={23}
          height={40}
          className="absolute top-0 right-2"
          quality={100}
        />
      )}
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "rounded h-7 w-7 bg-darkBlue shadow-feature-card-icon dark:shadow-button",
            "flex items-center justify-center"
          )}
        >
          <Image src={icon} alt="" className="min-h-fit min-w-fit" />
        </span>
        <TextSm className="font-medium">{proxyName}</TextSm>
      </div>
      <div className="mt-5 flex items-center gap-3.5">
        <div className="flex items-baseline">
          <span className="text-base leading-5 font-medium text-lightBlue">
            $
          </span>
          <p className="text-22 leading-7 font-medium">{price.toFixed(2)}</p>
          <span className="font-medium text-13 text-grey3">/month</span>
        </div>

        <div className="py-1 px-2 border dark:bg-dark-200 border-border-gray-2 dark:border-border-dark-500 rounded-2xl shadow-tag-border">
          <p className="text-[8px] leading-3 font-medium text-lightBlue">
            STARTS AT{startAt}
          </p>
        </div>
      </div>

      <p className="text-xs font-medium text-grey3 mt-2.5">{desc}</p>

      <Link href={link ?? "https://dashboard.beyondproxy.io"}>
        <Button className="mt-3 w-full">Self-Checkout</Button>
      </Link>

      <div className="mt-3">
        <TextXs className="font-medium text-grey3">Use Cases</TextXs>
        <div className="mt-2 flex gap-2">
          {useCases.map((item) => (
            <div
              className={cn(
                "rounded p-2 bg-grey dark:bg-dark-200",
                "font-medium text-10"
              )}
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ProxyCard;
