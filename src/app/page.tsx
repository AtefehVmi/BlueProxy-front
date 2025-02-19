import Features from "@/modules/dashboard/Features";
import Hero from "@/modules/dashboard/Hero";
import PremiumQualityProxies from "@/modules/dashboard/PremiumQualityProxies";

export default function Home() {
  return (
    <div className="max-w-1512 mx-auto">
      <Hero />
      <div className="py-8"></div>
      <PremiumQualityProxies />
      <Features />
    </div>
  );
}
