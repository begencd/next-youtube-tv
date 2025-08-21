import { TvChannelsResponseType } from "@/types/ResponseTypes";
import AllChannels from "./AllChannels";

export default async function FeaturesSection({
  tvChannelsData,
  sectionTitle,
}: {
  tvChannelsData: TvChannelsResponseType;
  sectionTitle: string;
}) {
  return (
    <section className="max-w-[90rem] w-full mx-auto px-4 md:px-16 py-8 sm:py-12 xl:py-16">
      <div className="w-full">
        <div className="xl:mb-8 mb-4 flex flex-col xl:gap-8 gap-4 w-full">
          <h2 className="font-bold xl:text-5xl sm:text-4xl text-2xl text-center">
            {sectionTitle}
          </h2>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <AllChannels tvChannelsData={tvChannelsData} />
      </div>
    </section>
  );
}
