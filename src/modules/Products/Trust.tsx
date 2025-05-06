import TextSm from "@/components/Typography/TextSm";
import TrustCard from "./TrustCard";
import UserImage from "public/products/user-image.png";
import cn from "@/utils/cn";
import UserImage2 from "public/products/second-user.png";
import UserImage3 from "public/products/third-user.png";
import UserImage4 from "public/products/fourth-user.png";

const Trust = ({ title }: { title: string }) => {
  return (
    <div className="border border-lightBlue6 bg-lightBlue4 dark:bg-dark-200 dark:border-border-dark-300">
      <div className="mt-20 max-w-1040 mx-auto text-center">
        <p className="text-10 font-medium text-primary-dark">
          Unique Proxies, Ultimate Performance
        </p>
        <p className="mt-5 text-black dark:text-white font-medium text-3xl">
          {title}
        </p>
        <TextSm className="mt-3 text-black/70 dark:text-white/70">
          +10,000 Clients Trust Us
        </TextSm>

        <div className="mt-16 bg-lightBlue2 dark:bg-dark border border-lightBlue6 dark:border-border-dark-300 overflow-hidden rounded-lg relative mb-14">
          <div
            className={cn(
              "absolute top-10 left-0 w-24 h-[420px] dark:bg-services-dark bg-blue-linear"
            )}
          ></div>

          <div
            className={cn(
              "absolute top-10 right-0 w-24 h-[420px] rotate-180 dark:bg-services-dark bg-blue-linear"
            )}
          ></div>

          <div className="flex items-center gap-6 mt-10 -ml-16">
            <TrustCard
              image={UserImage}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
            <TrustCard
              image={UserImage}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
            <TrustCard
              image={UserImage4}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
            <TrustCard
              image={UserImage2}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
          </div>
          <div className="flex gap-6 items-center mt-6 mb-10">
            <TrustCard
              image={UserImage3}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
            <TrustCard
              image={UserImage2}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
            <TrustCard
              image={UserImage3}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
            <TrustCard
              image={UserImage4}
              name="Isabella G"
              role="Tecnical Director"
              stars={4}
              quote="Beyond Residential proxies provide stable and efficient support for my  app and account management. With the reliable proxy network, I can  smoothly handle account operations across different regions, avoiding  security issues caused by frequent IP changes."
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Trust;
