import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import GoogleIcon from "public/icons/google-icon.svg";
import DashboardImage from "public/dashboard.png";
import Image from "next/image";
import TextureImage from "public/hero-texture.png";
import cn from "@/utils/cn";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative max-w-1512 mx-auto">
      <Image
        src={TextureImage}
        alt=""
        className="absolute z-0 top-8"
        quality={100}
      />
      <div
        className={cn(
          "max-w-1404 ml-auto",
          "flex flex-col lg:flex-row gap-6 items-center pt-16 overflow-hidden xl:overflow-visible"
        )}
      >
        <div className="max-w-[36.75rem] z-50">
          <h1 className="font-medium text-45">
            Your key to unrestricted
            <br /> internet access
          </h1>
          <TextXs className="mt-4 text-black/70">
            Unlock Unmatched Speed and Reliability with Our Advanced Ethical
            Proxy Network – Over 45M+ Proxies and 99.9% Guaranteed Uptime to
            Power Your Success!
          </TextXs>

          <div className="flex gap-6 mt-8 whitespace-nowrap">
            <Link href={"https://dashboard.beyondproxy.io"}>
              <Button>Get connected Today</Button>
            </Link>
            <Link href={"https://dashboard.beyondproxy.io"}>
              <Button variant="secondary" RightIcon={GoogleIcon}>
                Sign in with Google
              </Button>
            </Link>
          </div>
        </div>
        <div className="z-50 -mr-56">
          {/* <Image
            src={DashboardImage}
            quality={100}
            priority
            alt="dashboard image"
          /> */}
          <Image
            src={DashboardImage}
            quality={100}
            priority
            width={1020}
            height={900}
            className="border p-3 rounded-lg border-border-grey-4 bg-grey5/70"
            alt="dashboard image"
          />
        </div>
      </div>
    </div>
  );
};
export default Hero;
