import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import QuestionCard from "./QuestionCard";

export default function QuestionsSection() {
  return (
    <section className=" px-4 md:px-16 py-8 sm:py-12 xl:py-16 bg-section-bg">
      <div className="max-w-[90rem] w-full mx-auto">
        <div className="xl:mb-16 sm:mb-12 mb-8 px-4 md:px-16">
          <h2 className="font-bold xl:text-5xl sm:text-4xl text-2xl text-center text-background sm:mb-12 xl:mb-16">
            Stream across devices
          </h2>
        </div>
        <div className="flex items-stretch flex-col lg:flex-row flex-wrap gap-x-16">
          <div className="w-full lg:w-[calc(50%-2rem)]">
            <div className="flex flex-col">
              <QuestionCard
                id="card-1"
                details=" That’s 100+ channels of local and national live sports, breaking news,
        and must-see shows the moment they air, all included in our Base Plan.
        You’ll get to record your favorites with unlimited cloud DVR storage
        space and share 6 accounts with your household. And if you’re looking
        for more flexible options,"
                title="What is YouTube TV, and what do I get with it?"
                summary="YouTube TV is cable reimagined. We are a subscription streaming service that lets you watch live and on-demand TV from major broadcast and popular cable networks like ABC, CBS, NBC, ESPN, AMC, HGTV, TNT, and more."
              />
              <QuestionCard
                id="card-2"
                details=" That’s 100+ channels of local and national live sports, breaking news,
        and must-see shows the moment they air, all included in our Base Plan.
        You’ll get to record your favorites with unlimited cloud DVR storage
        space and share 6 accounts with your household. And if you’re looking
        for more flexible options,"
                title="What is YouTube TV, and what do I get with it?"
                summary="YouTube TV is cable reimagined. We are a subscription streaming service that lets you watch live and on-demand TV from major broadcast and popular cable networks like ABC, CBS, NBC, ESPN, AMC, HGTV, TNT, and more."
              />
            </div>
          </div>
          <div className="w-full lg:w-[calc(50%-2rem)] text-background">
            <Accordion type="multiple" className="w-full">
              {Array.from({ length: 8 }).map((_, index) => (
                <AccordionItem
                  value={`item-${index}`}
                  className="border-background"
                  key={index}
                >
                  <AccordionTrigger className="text-lg">
                    Is it accessible?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
