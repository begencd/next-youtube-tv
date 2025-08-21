"use client";

import { TvChannelType } from "@/types/ResponseTypes";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function TvChannels({
  channels,
}: {
  channels: TvChannelType[];
}) {
  const { theme } = useTheme();
  return (
    <>
      {channels?.map((channel, index) => (
        <div key={"channel" + index}>
          <Image
            src={theme !== "dark" ? channel.logo_light! : channel.logo_dark!}
            width={100}
            className="w-full h-auto"
            height={100}
            alt="image"
          />
        </div>
      ))}
    </>
  );
}
