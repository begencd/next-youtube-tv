import { ContentBlockType } from "@/types/ResponseTypes";
import Image from "next/image";

export default function ImagesArea({ data }: { data: ContentBlockType }) {
  return (
    <div className="basis-1/2 relative p-12 xl:min-h-[unset] min-h-[14rem] sm:min-h-[15.75rem]">
      <div className="max-w-[20.25rem] absolute bottom-12 left-12 w-full z-[9]">
        <h2 className="text-xl sm:text-2xl xl:text-3xl font-bold text-white">
          {data?.headline}
        </h2>
      </div>
      <div className=" absolute inset-0 z-[8] w-full flex  items-start">
        {data?.image && (
          <Image
            className="max-w-full xl:max-w-[32.25rem] max-h-full size-full overflow-hidden aspect-[1620/1464] object-cover"
            src={data?.image!}
            width={500}
            height={500}
            alt="image"
          />
        )}
      </div>
    </div>
  );
}
