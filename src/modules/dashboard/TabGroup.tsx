/* eslint-disable @typescript-eslint/no-explicit-any */
import TextXs from "@/components/Typography/TextXs";
import { cn } from "@/utils/cn";
import { StaticImageData } from "next/image";
import React from "react";

interface Tab {
  id: number;
  header: string | React.ReactNode;
  image: StaticImageData;
  cards: React.ReactNode;
  colors: string;
}

interface TabGroupProps {
  className?: string;
  tabs: Tab[];
  activeTab: Tab;
  onTabChange: (tab: any) => void;
}

const TabGroup = ({
  tabs,
  className,
  onTabChange,
  activeTab,
}: TabGroupProps) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "flex p-1 rounded-lg gap-3 border dark:border-border-dark-600 overflow-auto w-full sm:w-fit",
          activeTab.colors,
          className
        )}
      >
        {tabs.map((tab, index) => (
          <TextXs
            key={index}
            className={cn(
              "px-3 py-2 rounded-md cursor-pointer font-medium shadow-tab-shadow dark:shadow-none",
              activeTab.id === tab.id
                ? "bg-white dark:bg-dark text-black dark:text-white"
                : activeTab.colors
            )}
            onClick={() => onTabChange(tab)}
          >
            {tab.header}
          </TextXs>
        ))}
      </div>

      <div className="mt-5">{activeTab.cards}</div>
    </div>
  );
};

export default TabGroup;
