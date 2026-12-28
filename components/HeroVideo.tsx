"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "./Locale";

/**
 * Silent looping hero video. The poster (the video's first frame) is in the server HTML, and the
 * video is only fetched after the page has loaded, so it never delays the first view.
 * Visitors who prefer reduced motion or are saving data keep the poster until they press play.
 */
export default function HeroVideo({ src, poster, href, caption }: { src: string; poster: string; href: string; caption: string }) {
  const { t } = useT();
  const ref = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setWanted(true);
    if (document.readyState === "complete") {
      const id = setTimeout(start, 0);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  // Play only while on screen.
  useEffect(() => {
    const v = ref.current;
    if (!v || !wanted) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch((err: DOMException) => {
        // Autoplay blocked: offer the play button. (Scrolling away mid-load rejects with AbortError; ignore it.)
        if (err.name === "NotAllowedError") setWanted(false);
      });
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [wanted]);

  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-[24rem] md:max-w-[28rem]">
      {/* outline of the same arch, just outside the picture */}
      <svg aria-hidden viewBox="0 0 300 400" preserveAspectRatio="none" className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] overflow-visible">
        <path d="M0 400V128C0 68 84 40 150 0 216 40 300 68 300 128V400Z" fill="none" stroke="var(--gold)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="arch absolute inset-0 isolate overflow-hidden bg-surface-2">
        <Image src={poster} alt="" fill sizes="(min-width:768px) 448px, 90vw" priority className="object-cover" />
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setStarted(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${started ? "opacity-100" : "opacity-0"}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <Link href={href} className="absolute inset-0" aria-label={caption} />
        <p className="pointer-events-none absolute bottom-0 start-0 p-6 pe-20 font-display text-2xl font-semibold leading-tight text-white">{caption}</p>
        <button
          type="button"
          onClick={() => setWanted((w) => !w)}
          aria-label={t(wanted ? "a.pauseVideo" : "a.playVideo")}
          className="absolute bottom-5 end-5 grid h-11 w-11 place-items-center rounded-md bg-black/45 text-white transition hover:bg-black/65"
        >
          {wanted ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
