import { ContentBlockType } from "@/types/ResponseTypes";
import Card from "./Card";

export default async function FeatureLiveSection({
  contentData,
  sectionTitle,
}: {
  contentData: ContentBlockType[];
  sectionTitle: string;
}) {
  return (
    <section className="max-w-[90rem] w-full mx-auto px-4 md:px-16 py-8 sm:py-12 xl:py-16">
      <div className="xl:mb-16 sm:mb-12 mb-8">
        <h2 className="font-bold xl:text-5xl sm:text-4xl text-2xl text-center">
          {sectionTitle}
        </h2>
      </div>

      <div className="2xl:w-[90%] w-full mx-auto grid items-center justify-center lg:justify-between gap-8 grid-cols-1 sm:grid-cols-12 lg:grid-cols-3">
        {contentData?.map((card, index) => (
          <Card
            key={"live-card" + index}
            card={card}
            className={`
            col-span-1 sm:col-span-6 lg:col-span-1 
            ${index === 2 ? "col-start-1 sm:col-start-4 lg:col-start-3" : ""}
          `}
          />
        ))}
      </div>
    </section>
  );
}
