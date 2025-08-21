"use client";
import { SupportedDevicesType } from "@/types/ResponseTypes";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function SupportedDevicesCard({
  devices,
}: {
  devices: SupportedDevicesType[];
}) {
  const { theme } = useTheme();
  return (
    <>
      {devices.map((device, index) => (
        <div className="flex-[0_0_5rem] mx-4" key={"supported-device" + index}>
          <Image
            src={theme !== "dark" ? device?.logo_dark! : device?.logo_light!}
            width={80}
            height={30}
            alt={device?.name}
          />
        </div>
      ))}
    </>
  );
}
