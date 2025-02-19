"use client";
import TextXs from "@/components/Typography/TextXs";
import { cn } from "@/utils/cn";
import React, { useEffect, useState } from "react";

interface TabGroupProps {
  className: string;
  tabs: Array<{
    id: number;
    header: string | React.ReactNode;
    image: string;
    // content: React.ReactNode;
  }>;
}

const TabGroup = ({ tabs, className }: TabGroupProps) => {
  const [activeTab, setActiveTab] = useState(tabs?.[0]);

  useEffect(() => {}, [tabs]);

  return (
    <div
      className={cn(
        "flex p-1 rounded-lg gap-3",
        "bg-lightBlue2 border border-borderBlue",
        className
      )}
    >
      {tabs.map((tab, index) => (
        <TextXs
          key={index}
          className={cn(
            "px-3 py-2 rounded-md cursor-pointer text-lightBlue3 font-medium shadow-tab-shadow",
            activeTab.id === tab.id && "bg-white text-black"
          )}
          onClick={() => setActiveTab(tab)}
        >
          {tab.header}
        </TextXs>
      ))}
    </div>
  );
};

export default TabGroup;
