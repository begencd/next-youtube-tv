import Image from "next/image";
import Marquee from "../ui/Marquee";
import { PAGE, PAGE_SIZE } from "@/lib/constant";
import { getContentBlocks } from "@/lib/api";

export default async function MarqueeSection({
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
        page_size: PAGE_SIZE,
        section_block_id: sectionId,
      })
    : { results: [] };

  return (
    <section>
      <div className="xl:mb-16 sm:mb-12 mb-8 px-4 md:px-16 pt-8 sm:pt-12 xl:pt-16">
        <h2 className="font-bold xl:text-5xl sm:text-4xl text-2xl text-center">
          {sectionTitle}
        </h2>
        <h3 className="xl:text-lg sm:text-base text-center text-text-secondary">
          {sectionBody}
        </h3>
      </div>
      <div className="pb-8 sm:pb-12 xl:pb-16">
        <Marquee className="mb-7" speed={50}>
          <ul className="flex gap-7 ">
            {contentBlocks?.results.map((content, index) => (
              <li
                key={"marquee" + index}
                title={content.headline!}
                className="w-[12.5rem] sm:w-[15.5rem] lg:w-[22.75rem] aspect-video rounded-xl md:rounded-2xl relative"
              >
                {content.image && (
                  <Image
                    src={content.image!}
                    width={365}
                    className="w-full h-auto object-cover aspect-auto max-w-[12.5rem] sm:max-w-[15.5rem] lg:max-w-[22.75rem] rounded-xl md:rounded-2xl shrink-0"
                    height={205}
                    alt="image"
                  />
                )}
              </li>
            ))}
          </ul>
        </Marquee>
        <Marquee className="mb-7" speed={60}>
          <ul className="flex gap-7 ">
            {contentBlocks?.results.map((content, index) => (
              <li
                key={"marquee" + index}
                title={content.headline!}
                className="w-[12.5rem] sm:w-[15.5rem] lg:w-[22.75rem] aspect-video rounded-xl md:rounded-2xl relative"
              >
                {content.image && (
                  <Image
                    src={content.image!}
                    width={365}
                    className="w-full h-auto object-cover aspect-auto max-w-[12.5rem] sm:max-w-[15.5rem] lg:max-w-[22.75rem] rounded-xl md:rounded-2xl shrink-0"
                    height={205}
                    alt="image"
                  />
                )}
              </li>
            ))}
          </ul>
        </Marquee>
      </div>
    </section>
  );
}
