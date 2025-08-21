"use client";
import { useEffect, useRef } from "react";
import Hls from "hls.js";

type VideoPlayerProps = {
  src: string | null;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  isPlaying?: boolean;
};

export default function VideoPlayer({
  src,
  className = "",
  autoPlay = true,
  muted = true,
  loop = true,
  controls = false,
  isPlaying = true,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!src || !videoRef.current) {
      console.warn("No source or video element");
      return;
    }

    const isHls = src.endsWith(".m3u8");
    const video = videoRef.current;

    if (isHls && Hls.isSupported()) {
      console.log("Starting hls.js");
      const hls = new Hls({
        debug: process.env.NODE_ENV === "production" ? false : true,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log("HLS manifest successfully uploaded");
      });
      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error("HLS.js error:", event, data);
        if (data.fatal) {
          console.error("Critical HLS error, retrying...");
          hls.startLoad();
        }
      });

      return () => {
        console.log("Cleaning up hls.js");
        hls.destroy();
      };
    } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
      console.log("Browser supports native HLS");
      video.src = src;
    } else {
      console.warn("HLS not supported, local video used");
      video.src = src;
    }
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.play().catch((err) => console.warn("Play error:", err));
    } else {
      video.pause();
    }
  }, [isPlaying]);

  const isHls = src?.endsWith(".m3u8");

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      controls={controls}
      playsInline
    >
      {!isHls && src && <source src={src} type="video/mp4" />}
      Your browser does not support the video tag.
    </video>
  );
}
