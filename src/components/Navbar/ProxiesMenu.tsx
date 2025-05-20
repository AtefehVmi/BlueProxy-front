"use client";

import cn from "@/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

const proxyItems = [
  { name: "Residential proxy", href: "/products/rotating-residential" },
  //   { name: "Rotating proxy", href: "/products/datacenter" },
  { name: "ISP proxy", href: "/products/isp" },
];

const ProxiesMenu = ({ className }: { className?: string }) => {
  const pathname = usePathname();

  return (
    <div className={cn("bg-transparent z-50", className)}>
      <div
        className={cn(
          "bg-white dark:bg-dark-300 mt-5 rounded-xl shadow-proxy-menu dark:shadow-proxy-menu-dark"
        )}
      >
        <div className="py-3 flex flex-col gap-2.5">
          {proxyItems.map((proxy, index) => {
            const isActive = pathname === proxy.href;
            const isLast = index === proxyItems.length - 1;

            return (
              <Link
                key={index}
                href={proxy.href}
                className={cn(
                  "text-xs hover:text-primary-dark relative px-3",
                  !isLast &&
                    "border-b border-[#EDEDED] dark:border-border-dark-300 pb-2.5",
                  "text-[#4D4D4D] dark:text-white/50",
                  isActive && "text-primary-dark dark:text-primary-dark"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 w-1 h-3.5 bg-primary-dark" />
                )}
                {proxy.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default ProxiesMenu;
