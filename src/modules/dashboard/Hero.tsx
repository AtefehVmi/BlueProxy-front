import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import GoogleIcon from "public/icons/google-icon.svg";
import DashboardImage from "public/dashboard-image.png";
import Image from "next/image";
import TextureImage from "public/hero-texture.png";

const Hero = () => {
  return (
    <div className="relative max-w-1512 mx-auto">
      <Image
        src={TextureImage}
        alt=""
        className="absolute z-0 top-8"
        quality={100}
      />
      <div className="max-w-1404 ml-auto flex gap-6 items-center pt-16">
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

          <div className="flex gap-6 mt-8">
            <Button>Get connected Today</Button>
            <Button variant="secondary" RightIcon={GoogleIcon}>
              Sign in with Google
            </Button>
          </div>
        </div>
        <div className="z-50">
          <Image
            src={DashboardImage}
            quality={100}
            priority
            alt="dashboard image"
          />
        </div>
      </div>
    </div>
  );
};
export default Hero;
