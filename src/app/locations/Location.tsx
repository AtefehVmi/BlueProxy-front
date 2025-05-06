import Button from "@/components/Button";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import Image, { StaticImageData } from "next/image";

type LocationProps = { flag: StaticImageData; name: string; num: number };

type Props = { location: string; btnUrl: string; locations: LocationProps[] };

const Location = ({ location, btnUrl, locations }: Props) => {
  return (
    <div className="max-w-[982px] mx-auto">
      <p className="text-3xl font-medium text-black text-center">{location}</p>
      <div className="mt-9 grid grid-cols-6 gap-5">
        {locations.map((location) => (
          <div
            className="rounded-lg p-3 bg-white/60 border border-border-gray"
            key={location.name}
          >
            <Image src={location.flag} alt="flag" />
            <TextSm className="font-medium text-black mt-3">
              {location.name}
            </TextSm>
            <TextXs className="text-black/70">{location.num}</TextXs>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center">
        <Button href={btnUrl} variant="secondary">
          View More
        </Button>
      </div>
    </div>
  );
};
export default Location;
