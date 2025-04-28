import BestProxySolution from "@/modules/dashboard/BestProxySolution";
import BusinessProxyUsage from "@/modules/dashboard/BusinessProxyUsage";
import DashboardSignIn from "@/modules/dashboard/DashboardSignIn";
import ExploreProxyServices from "@/modules/dashboard/ExploreProxyServices";
import Features from "@/modules/dashboard/Features";
import Hero from "@/modules/dashboard/Hero";
import Locations from "@/modules/dashboard/Locations";
import PremiumQualityProxies from "@/modules/dashboard/PremiumQualityProxies";
import Proxies from "@/modules/dashboard/Proxies";
import TrialStore from "@/modules/Trial/TrialStore";
import TrialValidator from "@/modules/Trial/Validator";
import { Metadata } from "next";
import DashboardImage from "public/bottom-dashboard.png";

export const metadata: Metadata = {
  title: "BeyondProxy",
  description:
    "Residential proxies with 150+ Countries. Astonishing pool of 15M+ IP addresses",
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  robots: "index",
  openGraph: {
    title: "BeyondProxy",
    description:
      "Residential proxies with 150+ Countries. Astonishing pool of 15M+ IP addresses",
    images: ["/meta-logo.png"],
    url: "https://beyondproxy.io",
  },
  twitter: {
    card: "summary",
    title: "BeyondProxy",
    description:
      "Residential proxies with 150+ Countries. Astonishing pool of 15M+ IP addresses",
    images: ["/meta-logo.png"],
  },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  return (
    <div className="max-w-full mx-auto overflow-hidden px-3 lg:px-0">
      <TrialValidator params={params} />
      <Hero />
      <div className="py-8"></div>
      <PremiumQualityProxies />
      <Features />
      <div className="py-24"></div>
      <Proxies />
      <div className="py-24"></div>
      <ExploreProxyServices />
      <div className="py-20"></div>
      <BestProxySolution />
      <div className="py-40"></div>
      <BusinessProxyUsage />
      <div className="py-24"></div>
      <Locations />
      <div className="py-12"></div>
      <div className="max-w-[1352px] mx-auto h-px bg-lightBlue5 dark:bg-dark-200"></div>
      <DashboardSignIn
        btnLink="https://dashboard.beyondproxy.io"
        title="A Refreshed, Easy-to-Use Dashboard"
        btnText="Sign in Now"
        image={DashboardImage}
      />
    </div>
  );
}
