"use client";

import { TvChannelsResponseType } from "@/types/ResponseTypes";
import TvChannels from "./TvChannels";
import { Button } from "../ui/button";
import TvChannelsModal from "../modal/TvChannelsModal";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function AllChannels({
  tvChannelsData,
}: {
  tvChannelsData: TvChannelsResponseType;
}) {
  const [seeAllChannels, setSeeAllChannels] = useState(false);
  const t = useTranslations("HomePage");
  return (
    <>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 w-full xs:w-[23.5rem] sm:w-full lg:w-[57rem] mx-auto">
        <TvChannels channels={tvChannelsData?.results} />
      </div>
      {/* {tvChannelsData.results.length > 16 && ( */}
      <div className="flex items-center justify-center w-full">
        <Button
          size={"xl"}
          variant={"transparent-primary"}
          className="cursor-pointer"
          onClick={() => setSeeAllChannels(true)}
        >
          {t("seeAllButton")}
        </Button>
      </div>
      {/* )} */}
      <TvChannelsModal
        isOpen={seeAllChannels}
        channels={tvChannelsData?.results}
        onClose={() => setSeeAllChannels(false)}
        headline={t("tvChannelsModalTitle")}
      />
    </>
  );
}
