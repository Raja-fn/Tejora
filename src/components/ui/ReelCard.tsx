"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MOTION_OK } from "@/lib/animations";
import type { HeroCard } from "@/lib/content";
import { cn } from "@/lib/utils";

interface ReelCardProps {
  card: HeroCard;
  paused: boolean;
  /** Load the poster straight away: only for cards visible on first paint. */
  eager?: boolean;
}

/**
 * Vertical 9:16 clip. Starts as a poster; the video player is only created once
 * the card is on screen, and never if motion is reduced.
 */
export function ReelCard({ card, paused, eager = false }: ReelCardProps) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia(MOTION_OK).matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry?.isIntersecting ?? false;
        setOnScreen(visible);
        if (visible) setHasVideo(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // play() rejects when the browser blocks autoplay (e.g. data saver). The poster stays up, which is fine.
    if (onScreen && !paused) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [onScreen, paused, hasVideo]);

  const studio = card.kind === "studio";
  const darkText = studio && card.tone === "dark";

  return (
    <div ref={root} className="card-edge relative aspect-[9/16] overflow-hidden [container-type:inline-size] rounded-card bg-ink-2">
      {card.poster && (
        <Image
          src={card.poster}
          alt=""
          fill
          sizes="(min-width: 768px) 270px, 50vw"
          loading={eager ? "eager" : "lazy"}
          draggable={false}
          className="pointer-events-none object-cover"
        />
      )}
      {hasVideo && (
        <video
          ref={video}
          src={card.src}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_0_1px_theme(colors.ivory/10%)]" />

      {studio ? (
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 bg-gradient-to-t p-4 pt-16",
            darkText ? "from-ivory/90 to-ivory/0 text-ink" : "from-ink/80 to-ink/0 text-ivory",
          )}
        >
          <p className="whitespace-nowrap font-serif text-[clamp(18px,14cqw,28px)] italic leading-[1]">{card.title}</p>
          <p className={cn("mt-1 text-[13px] leading-[20px]", darkText ? "text-ink/80" : "text-ivory/80")}>
            {card.caption}
          </p>
        </div>
      ) : (
        card.handle && (
          <p className="absolute bottom-3 left-3 max-w-[calc(100%-24px)] truncate rounded-pill border border-gold/25 bg-ink/80 px-3 py-1 text-[13px] font-medium leading-[20px] text-ivory">
            {card.handle}
          </p>
        )
      )}
    </div>
  );
}
