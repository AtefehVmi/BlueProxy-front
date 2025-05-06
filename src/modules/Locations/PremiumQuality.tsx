import TextSm from "@/components/Typography/TextSm";
import Image from "next/image";
import ArrowDown from "public/arrow-down.png";

const PremiumQuality = () => {
  return (
    <div className="max-w-1404 mx-auto mb-40 md:mb-0">
      <div>
        <TextSm className="text-center">With Premium Quality Proxies</TextSm>
        <div className="mt-12 flex items-center justify-center">
          <Image quality={100} src={ArrowDown} alt="" />
        </div>
      </div>
    </div>
  );
};
export default PremiumQuality;
