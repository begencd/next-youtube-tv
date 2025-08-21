"use client"; // Client-side rendering için
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface QuestionCardProps {
  id: string;
  title: string;
  summary: string;
  details: string;
}

export default function QuestionCard({
  id,
  title,
  summary,
  details,
}: QuestionCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className="px-[2rem] sm:px-[4.5rem] py-[6rem] border-b border-white bg-query-card-bg first:rounded-tl-2xl first:rounded-br-2xl last:rounded-tl-2xl last:rounded-br-2xl w-full"
      role="region"
      aria-labelledby={`question-title-${id}`}
    >
      <h3
        id={`question-title-${id}`}
        className="xl:text-3xl sm:text-2xl text-xl font-bold xl:mb-8 mb-4 text-background"
      >
        {title}
      </h3>

      <div>
        <p className="xl:text-lg text-base mb-[1em] text-background">
          {summary}
        </p>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="xl:text-lg text-base mb-[1em] text-background">
              {details}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size={"xl"}
        variant={"transparent-primary"}
        className="cursor-pointer px-4 mb-4"
        onClick={toggleOpen}
        aria-expanded={isOpen}
        aria-controls={`question-content-${id}`}
      >
        {isOpen ? "Kapat" : "Beýlekileri görmek"}
      </Button>
    </div>
  );
}
