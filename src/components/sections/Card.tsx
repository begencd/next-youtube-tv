"use client";

import { ContentBlockType } from "@/types/ResponseTypes";
import { useTheme } from "next-themes";
import Image from "next/image";
export default function Card({
  className = "",
  card,
}: {
  className?: string;
  card: ContentBlockType;
}) {
  const { theme } = useTheme();
  return (
    <div
      className={`w-full h-full flex items-center bg-live-card rounded-2xl flex-col px-6 ${className}`}
    >
      <div className="flex items-center justify-center h-[7.5rem]">
        {theme === "dark" ? (
          <Image src={card?.icon_dark!} width={72} height={72} alt="icon" />
        ) : (
          <Image src={card?.icon_light!} width={72} height={72} alt="icon" />
        )}
      </div>
      <h2 className="text-center mb-4 font-bold xl:text-3xl sm:text-2xl text-xl ">
        {card?.headline}
      </h2>
      <p className="mb-4 xl:text-lg sm:text-base text-base text-center">
        {card?.body}
      </p>
    </div>
  );
}
