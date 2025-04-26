import TextSm from "@/components/Typography/TextSm";
import React from "react";
import Plan from "./Plan";

type Props = { title: string };

const ProxyPlans: React.FC<Props> = ({ title }) => {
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
        <Plan
          plan="1"
          perPlan="$ 3.50"
          tag="/Price Per GB"
          desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
          totalPrice={3.5}
        />

        <Plan
          plan="5"
          perPlan="$ 3.50"
          tag="/Price Per GB"
          desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
          totalPrice={12.5}
        />

        <Plan
          plan="10"
          perPlan="$ 3.50"
          tag="/Price Per GB"
          desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
          totalPrice={20.5}
        />
      </div>
    </div>
  );
};
export default ProxyPlans;
