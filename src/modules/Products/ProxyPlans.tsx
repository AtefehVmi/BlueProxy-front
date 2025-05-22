import TextSm from "@/components/Typography/TextSm";
import React from "react";
import Plan from "./Plan";

type Plans = {
  plan: string;
  perPlan?: string;
  desc: string;
  totalPrice: number;
  tag?: string;
  bookmark: boolean;
};

type Props = { title: string; link?: string; plans: Plans[] };

const ProxyPlans: React.FC<Props> = ({ title, link, plans }) => {
  return (
    <div
      id="pricing"
      className="max-w-1310 mx-auto flex flex-col lg:flex-row justify-between"
    >
      <div className="max-w-[358px] mx-auto lg:mx-0 text-center lg:text-left">
        <p className="text-10 font-medium text-lightBlue">
          Speed, Privacy, and Reach.
        </p>
        <h2 className="text-3xl font-medium mt-4">{title}</h2>
        <TextSm className="text-black/70 dark:text-white/70 mt-3">
          Empowering your digital needs with seamless, anonymous access to the
          web.
        </TextSm>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 lg:mt-0">
        {plans.map((plan, index) => (
          <Plan
            bookmark={plan.bookmark}
            key={index}
            plan={plan.plan}
            perPlan={plan.perPlan}
            tag={plan.tag}
            desc={plan.desc}
            totalPrice={plan.totalPrice}
            link={link}
          />
        ))}
      </div>
    </div>
  );
};
export default ProxyPlans;
