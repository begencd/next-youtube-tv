import DoobleColSection from "@/components/sections/DoobleColSection";
import FeatureLiveSection from "@/components/sections/FeatureLiveSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import MainAndImagesSection from "@/components/sections/MainAndImagesSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
// import QuestionsSection from "@/components/sections/QuestionsSection";
import StreamAcrossDevicesSection from "@/components/sections/StreamAcrossDevices";
import { getContentBlocks, getSectionBlocks, getTvChannels } from "@/lib/api";
import { PAGE, PAGE_SIZE } from "@/lib/constant";
import {
  ContentBlockType,
  TvChannelsResponseType,
} from "@/types/ResponseTypes";

export default async function Home() {
  const sectionBlocksData = await getSectionBlocks({
    page: PAGE,
    page_size: PAGE_SIZE,
  });

  const tvChannelsData = await getTvChannels({
    page: PAGE,
    page_size: 16,
  });

  const liveSectionContentBlocksData = sectionBlocksData?.results[2]?.id!
    ? await getContentBlocks({
        page: PAGE,
        page_size: 4,
        section_block_id: sectionBlocksData?.results[2]?.id!,
      })
    : { results: [] };

  return (
    <div className="relative h-full min-h-full">
      <MainAndImagesSection
        sectionId={sectionBlocksData?.results[0]?.id || 0}
      />
      <FeaturesSection
        tvChannelsData={tvChannelsData as TvChannelsResponseType}
        sectionTitle={sectionBlocksData?.results[1]?.headline!}
      />
      <FeatureLiveSection
        sectionTitle={sectionBlocksData?.results[2]?.headline!}
        contentData={
          liveSectionContentBlocksData?.results?.slice(
            0,
            3
          ) as ContentBlockType[]
        }
      />
      <DoobleColSection
        contentData={
          liveSectionContentBlocksData?.results?.slice(3) as ContentBlockType[]
        }
      />
      <StreamAcrossDevicesSection
        sectionTitle={sectionBlocksData?.results?.[3]?.headline!}
        sectionBody={sectionBlocksData?.results?.[3]?.body!}
        sectionId={sectionBlocksData?.results?.[3]?.id || 0}
      />
      <MarqueeSection
        sectionTitle={sectionBlocksData?.results?.[4]?.headline!}
        sectionBody={sectionBlocksData?.results?.[4]?.body!}
        sectionId={sectionBlocksData?.results?.[4]?.id || 0}
      />
      {/* <QuestionsSection /> */}
    </div>
  );
}
