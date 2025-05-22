import React from "react";
import PlanIcon from "public/icons/plan.svg";
import Image from "next/image";
import BookmarkImage from "public/proxy-tag.svg";
import cn from "@/utils/cn";
import TextSm from "@/components/Typography/TextSm";
import Link from "next/link";
import Button from "@/components/Button";

type PlanProps = {
  plan: string;
  perPlan?: string;
  desc: string;
  totalPrice: number;
  bookmark?: boolean;
  tag?: string;
  link?: string;
};

const Plan: React.FC<PlanProps> = ({
  plan,
  perPlan,
  desc,
  totalPrice,
  bookmark,
  tag,
  link,
}) => {
  return (
    <div
      className={cn(
        "relative p-3 border rounded-lg shadow-feature-card border-border-gray/70 dark:border-border-dark-400/70 lg:max-w-[269px]"
      )}
    >
      {bookmark && (
        <Image
          src={BookmarkImage}
          alt="bookmark"
          width={23}
          height={40}
          quality={100}
          className="absolute top-0 right-2"
        />
      )}
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "rounded h-7 w-7 bg-darkBlue shadow-feature-card-icon dark:shadow-button",
            "flex items-center justify-center"
          )}
        >
          <Image src={PlanIcon} alt="" className="min-h-fit min-w-fit" />
        </span>
        <TextSm className="font-medium">{plan}</TextSm>
      </div>

      <div className="mt-4">
        {perPlan && tag && (
          <div className="flex items-baseline">
            <p className="text-xs leading-7 font-medium">{perPlan}</p>
            <span className="font-medium text-xs text-grey3">{tag}</span>
          </div>
        )}

        <p className="text-xs font-medium text-grey3 mt-4">{desc}</p>

        <div className="flex items-center gap-3">
          <div className="flex items-baseline">
            <span className="text-primary-dark font-medium text-base">$</span>
            <p className="text-22 font-medium">{totalPrice.toFixed(2)}</p>
            <p className="text-grey3 font-medium text-13">/Total Price</p>
          </div>
          <div className="py-0.5 px-1.5 border dark:bg-dark-200 border-border-gray-2 dark:border-border-dark-500 rounded-2xl shadow-tag-border">
            <p className="text-[8px] leading-3 font-medium text-lightBlue">
              STARTS AT
            </p>
          </div>
        </div>
      </div>

      <Link className="" href={link ?? "https://dashboard.beyondproxy.io"}>
        <Button className="w-full mt-3">Self-Checkout</Button>
      </Link>
    </div>
  );
};
export default Plan;
