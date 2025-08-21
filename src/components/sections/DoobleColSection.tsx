import { ContentBlockType } from "@/types/ResponseTypes";
import Image from "next/image";
import VideoPlayer from "../ui/VideoPlayer";

export default async function DoobleColSection({
  contentData,
}: {
  contentData: ContentBlockType[];
}) {
  const data = contentData?.[0];
  return (
    <section className="max-w-[90rem] w-full mx-auto px-4 md:px-16 py-8 sm:py-12 xl:py-16">
      <div className="flex  justify-between flex-col lg:flex-row w-full xl:gap-12 sm:gap-8 gap-4">
        <div className="w-full lg:w-[43.5rem]">
          <div className="mx-auto max-w-[42.5rem] relative">
            <VideoPlayer
              src={data?.video}
              className="w-[87%] absolute top-[3%] left-[6.8%]"
              loop
              muted
              autoPlay
            />
            <Image
              className="object-cover max-w-[42.5rem] size-full overflow-hidden aspect-[1920/1080]"
              src="/frame.webp"
              width={680}
              height={380}
              alt="image"
            />
          </div>
        </div>
        <div className="lg:text-left text-center w-full lg:w-[43.5rem] flex flex-col justify-start">
          <div className="xl:mb-16 sm:mb-12 mb-8">
            <h2 className="font-bold xl:text-5xl leading-tight sm:text-4xl text-2xl ">
              {data?.headline}
            </h2>
          </div>
          <p className="mb-4 xl:text-lg sm:text-base text-base">{data?.body}</p>
        </div>
      </div>
    </section>
  );
}
