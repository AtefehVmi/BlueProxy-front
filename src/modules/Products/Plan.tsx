import React from "react";
import PlanIcon from "public/icons/plan.svg";
import Image from "next/image";
import BookmarkImage from "public/proxy-tag.png";
import cn from "@/utils/cn";
import TextSm from "@/components/Typography/TextSm";
import Link from "next/link";
import Button from "@/components/Button";

type PlanProps = {
  plan: string;
  perPlan: string;
  desc: string;
  totalPrice: number;
  bookmark?: boolean;
  tag: string;
};

const Plan: React.FC<PlanProps> = ({
  plan,
  perPlan,
  desc,
  totalPrice,
  bookmark,
  tag,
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
          <Image src={PlanIcon} alt="" className="min-h-fit min-w-fit" />
        </span>
        <TextSm className="font-medium">{plan} GB</TextSm>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline">
          <span className="text-base leading-5 font-medium text-lightBlue">
            $
          </span>
          <p className="text-22 leading-7 font-medium">{perPlan}</p>
          <span className="font-medium text-13 text-grey3">{tag}</span>
        </div>

        <p className="text-xs font-medium text-grey3 mt-4">{desc}</p>

        <div className="flex items-center gap-3">
          <div className="flex items-center">
            <span className="text-primary-dark font-medium text-base">$</span>
            <p className="text-22 font-medium">{totalPrice.toFixed(2)}</p>
            <p className="text-grey3 font-medium text-13">/Total Price</p>
          </div>
          <div className="py-1 px-2 border dark:bg-dark-200 border-border-gray-2 dark:border-border-dark-500 rounded-2xl shadow-tag-border">
            <p className="text-[8px] leading-3 font-medium text-lightBlue">
              STARTS AT
            </p>
          </div>
        </div>
      </div>

      <Link className="" href={"https://dashboard.beyondproxy.io"}>
        <Button className="w-full mt-3">Self-Checkout</Button>
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-grey3 font-medium text-xs">Use Coupon Code</p>
        <p className="font-semibold text-xs text-deepBlue2">Beyondproxy20s</p>
      </div>
    </div>
  );
};
export default Plan;
