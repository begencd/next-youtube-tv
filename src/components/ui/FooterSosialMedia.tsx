import { getSosialMedias } from "@/lib/api";
import { PAGE, PAGE_SIZE } from "@/lib/constant";
import Image from "next/image";

export default async function FooterSosialMedia() {
  const sosialMediasData = await getSosialMedias({
    page_size: PAGE_SIZE,
    page: PAGE,
  });
  return (
    <>
      {sosialMediasData?.results?.map((sosialMedia) => (
        <a href={sosialMedia.link} key={"sosialmedya" + sosialMedia.id}>
          <Image
            src={sosialMedia?.social_media?.logo_dark}
            width={24}
            height={24}
            alt={sosialMedia?.social_media?.name}
          />
        </a>
      ))}
    </>
  );
}
