"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
  loopCount?: number;
}

export default function Marquee({
  children,
  speed = 100,
  direction = "left",
  className = "",
  loopCount = 3,
}: MarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);

  const updateContentWidth = () => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const firstChild = marquee.children[0] as HTMLElement;
    if (firstChild) {
      setContentWidth(firstChild.offsetWidth);
    }
  };

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    // İlk içeriği çoğalt
    const originalContent = marquee.innerHTML;
    marquee.innerHTML = originalContent.repeat(loopCount);

    // İlk genişlik hesaplaması
    updateContentWidth();

    // Ekran boyutu değiştiğinde genişliği güncelle
    window.addEventListener("resize", updateContentWidth);
    return () => window.removeEventListener("resize", updateContentWidth);
  }, [loopCount]);

  // Animasyon süresi: contentWidth / speed (saniyede piksel)
  const animationDuration = contentWidth / speed;

  return (
    <div className={`relative overflow-hidden w-full ${className}`}>
      <motion.div
        ref={marqueeRef}
        className="flex gap-4 whitespace-nowrap"
        animate={{
          x: direction === "left" ? [0, -contentWidth] : [-contentWidth, 0],
        }}
        transition={{
          x: {
            repeat: Infinity,
            duration: animationDuration,
            ease: "linear",
          },
        }}
        style={{
          animationPlayState:
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "paused"
              : "running",
        }}
        onHoverStart={() => {
          if (marqueeRef.current) {
            marqueeRef.current.style.animationPlayState = "paused";
          }
        }}
        onHoverEnd={() => {
          if (marqueeRef.current) {
            marqueeRef.current.style.animationPlayState = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches
              ? "paused"
              : "running";
          }
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
