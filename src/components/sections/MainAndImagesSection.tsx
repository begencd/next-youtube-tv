import { getContentBlocks } from "@/lib/api";
import ImagesArea from "./ImagesArea";
import VideoArea from "./VideoArea";
import { PAGE } from "@/lib/constant";
import { ContentBlockType } from "@/types/ResponseTypes";

export default async function MainAndImagesSection({
  sectionId,
}: {
  sectionId: number;
}) {
  const contentBlocks = sectionId
    ? await getContentBlocks({
        page: PAGE,
        page_size: 3,
        section_block_id: sectionId,
      })
    : { results: [] };

  return (
    <section className="w-full relative mb-16 flex flex-col xl:flex-row">
      <VideoArea data={contentBlocks?.results[0] as ContentBlockType} />
      <div className=" max-w-full min-w-full sm:max-w-[unset] sm:min-w-[unset]  xl:max-w-[32rem] xl:min-w-[25.75rem] w-full xl:w-[28.5%] flex flex-col sm:flex-row xl:flex-col relative">
        <ImagesArea data={contentBlocks?.results[1] as ContentBlockType} />
        <ImagesArea data={contentBlocks?.results[2] as ContentBlockType} />
      </div>
    </section>
  );
}
