import Button from "@/components/Button";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";

const locations = [
  { name: "United Kingdom", flag: "", number: "648,185" },
  { name: "Japan", flag: "", number: "156,111" },
  { name: "Canada", flag: "", number: "617,181" },
  { name: "Australlia", flag: "", number: "159,018" },
  { name: "United States", flag: "", number: "1,593,005" },
  { name: "Netherlands", flag: "", number: "351,067" },
  { name: "France", flag: "", number: "677,162" },
  { name: "Italy", flag: "", number: "85,761" },
  { name: "Brazil", flag: "", number: "2,491,064" },
  { name: "Spain", flag: "", number: "683,195" },
  { name: "South Korea", flag: "", number: "1,742,016" },
  { name: "Sweden", flag: "", number: "51,662" },
];

const Locations = () => {
  return (
    <div id="locations" className="max-w-[982px] mx-auto">
      <h2 className="text-3xl text-center font-medium">
        Popular Proxy Locations
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[22px] mt-9">
        {locations.map((item) => (
          <div
            key={item.name}
            className={cn(
              "rounded-lg border border-border-gray shadow-feature-card backdrop-blur",
              "p-3 bg-white/60 flex flex-col items-center"
            )}
          >
            <TextSm className="font-medium mt-3">{item.name}</TextSm>
            <TextXs className="text-black/70 mt-2">{item.number}</TextXs>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center mt-12">
        <Button variant="secondary">View More</Button>
      </div>
    </div>
  );
};
export default Locations;
