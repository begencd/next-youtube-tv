"use client";

import { Pause, Play } from "lucide-react";
import { Button } from "../ui/button";
import { ContentBlockType } from "@/types/ResponseTypes";
import VideoPlayer from "../ui/VideoPlayer";
import { useState } from "react";

export default function VideoArea({ data }: { data: ContentBlockType }) {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const togglePlay = () => setIsPlaying((prev) => !prev);
  return (
    <div className="flex flex-row grow-1 relative min-h-[calc(100vh-4rem)]">
      {data?.video && (
        <VideoPlayer
          src={data?.video}
          className="absolute size-full object-cover z-[-1] "
          isPlaying={isPlaying}
          muted
          loop
        />
      )}
      <div className="m-12 w-[calc(100%-3rem] absolute left-0 bottom-12">
        <h1 className="sm:max-w-[31.875rem] w-full mt-8 font-bold text-4xl sm:text-6xl xl:text-7xl text-white text-balance">
          {data?.headline}
        </h1>
        <div className="flex flex-col items-start mt-6 md:mt-12">
          <p className="text-lg sm:text-2xl text-white">{data?.body}</p>
        </div>
      </div>
      <div className="absolute top-6 right-6">
        <Button
          size={"lg"}
          variant={"outline"}
          onClick={togglePlay}
          className="cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6" />
          )}
        </Button>
      </div>
    </div>
  );
}
