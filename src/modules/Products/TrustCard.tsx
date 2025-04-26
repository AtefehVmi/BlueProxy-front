import Image, { StaticImageData } from "next/image";
import React from "react";
import QuoteImage from "public/icons/quote.svg";
import FullStar from "public/icons/star-full.svg";
import EmptyStar from "public/icons/star-empty.svg";

type Props = {
  image: StaticImageData;
  name: string;
  role: string;
  quote: string;
  stars: number;
};

const TrustCard: React.FC<Props> = ({ image, name, role, quote, stars }) => {
  return (
    <div className="border border-border-gray bg-white min-w-[269px] p-3 rounded-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src={image} alt="" />
          <div className="text-left">
            <p className="text-xs font-medium text-black">{name}</p>
            <p className="mt-px text-10 text-grey8">{role}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Image
              key={index}
              src={index < stars ? FullStar : EmptyStar}
              alt="star"
            />
          ))}
        </div>
      </div>

      <Image src={QuoteImage} alt="" className="mt-3" />

      <p className="mt-2.5 font-medium text-10 leading-4 text-left text-grey3">
        {quote}
      </p>
    </div>
  );
};
export default TrustCard;
