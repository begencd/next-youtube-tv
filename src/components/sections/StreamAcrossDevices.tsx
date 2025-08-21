// import { Button } from "../ui/button";
import DeviceCard from "./DeviceCard";
import { getContentBlocks, getSupportedDevices } from "@/lib/api";
import { PAGE, PAGE_SIZE } from "@/lib/constant";
// import SupportedDevicesCard from "./SupportedDeviceCard";

export default async function StreamAcrossDevicesSection({
  sectionId,
  sectionTitle,
  sectionBody,
}: {
  sectionId: number;
  sectionTitle: string;
  sectionBody: string;
}) {
  const contentBlocks = sectionId
    ? await getContentBlocks({
        page: PAGE,
        page_size: 4,
        section_block_id: sectionId,
      })
    : { results: [] };

  // const supportedDevices = await getSupportedDevices({
  //   page: PAGE,
  //   page_size: PAGE_SIZE,
  // });

  return (
    <section className=" px-4 md:px-16 py-8 sm:py-12 xl:py-16 bg-section-bg">
      <div className="max-w-[90rem] w-full mx-auto">
        <div className="xl:mb-16 sm:mb-12 mb-8 px-4 md:px-16 pt-8 sm:pt-12 xl:pt-16">
          <h2 className="font-bold xl:text-5xl sm:text-4xl text-2xl text-center text-background mb-4 xl:mb-8">
            {sectionTitle}
          </h2>
          <h3 className="xl:text-lg sm:text-base text-center text-text-secondary">
            {sectionBody}
          </h3>
        </div>
        {/* <div className="flex flex-row items-stretch mb-8 justify-center flex-wrap gap-4 h-7">
          <SupportedDevicesCard devices={supportedDevices.results} />
        </div> */}

        <div className="flex flex-wrap justify-between mt-[9rem] flex-col gap-4 w-full">
          <div className="flex flex-row items-stretch mb-8 flex-wrap gap-y-[7rem] gap-x-12 w-full">
            {contentBlocks?.results.map((content, index) => (
              <DeviceCard
                key={"device-card" + index}
                image={content.image!}
                title={content.headline!}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
