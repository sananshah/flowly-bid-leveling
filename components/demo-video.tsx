"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export function DemoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#E2E5EA] bg-[#F7F6F2] shadow-[0_24px_60px_-32px_rgba(30,58,95,0.45)] ring-1 ring-[#1E3A5F]/5">
      <video
        ref={ref}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        onPlay={() => setStarted(true)}
        className="block aspect-video w-full bg-[#F7F6F2]"
      >
        <source src={src} type="video/mp4" />
        <a href={src}>Download the video</a>
      </video>
      {!started && (
        <button
          type="button"
          onClick={() => ref.current?.play()}
          aria-label={`Play: ${label}`}
          className="group absolute inset-x-0 top-0 bottom-14 grid place-items-center bg-[#1E3A5F]/5 transition-colors hover:bg-[#1E3A5F]/10"
        >
          <span className="inline-flex h-14 items-center gap-3 rounded-full bg-[#1E3A5F] px-7 font-medium text-[#F7F6F2] shadow-lg transition-transform duration-300 group-hover:scale-[1.03]">
            <Play aria-hidden="true" className="w-4 h-4 fill-current" />
            Play demo · 0:54
          </span>
        </button>
      )}
    </div>
  );
}
