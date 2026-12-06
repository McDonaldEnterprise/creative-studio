"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoItem } from "@/lib/content";
import { embedSrc, safeAssetSrc } from "@/lib/media";
import { useScrollLock } from "@/lib/use-scroll-lock";

export function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const [active, setActive] = useState<VideoItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useScrollLock(active !== null);

  useEffect(() => {
    if (!active) return;
    document.querySelector("audio")?.pause();
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  function open(video: VideoItem) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActive(video);
  }

  function close() {
    setActive(null);
    opener.current?.focus();
  }

  if (videos.length === 0) {
    return <p className="empty">No videos yet. Add one in content/videos.json.</p>;
  }

  const orientation = active?.orientation === "portrait" ? "portrait" : "landscape";
  const fileSrc = active && active.kind !== "embed" ? safeAssetSrc(active.src) : null;
  const frameSrc = active && active.kind === "embed" ? embedSrc(active.src) : null;
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <>
      <div className="video-grid">
        {videos.map((video) => {
          const poster = video.poster ? safeAssetSrc(video.poster) : null;
          const shape = video.orientation === "portrait" ? "portrait" : "landscape";
          return (
            <article key={video.id} className={`video-card ${shape}`}>
              <button type="button" className="card-btn" onClick={() => open(video)}>
                <span className={`thumb ${shape}`}>
                  {poster ? <img src={poster} alt="" /> : <span className="thumb-fallback" />}
                  <span className="play" aria-hidden="true" />
                  {video.placeholder ? <span className="chip on-media">Placeholder</span> : null}
                  <span className="chip ratio">{shape === "portrait" ? "9:16" : "16:9"}</span>
                </span>
                <span className="card-copy">
                  <span className="card-title">{video.title}</span>
                  <span className="card-caption">{video.caption}</span>
                </span>
              </button>
            </article>
          );
        })}
      </div>

      {active ? (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button ref={closeRef} type="button" className="modal-close" onClick={close}>
            Close
          </button>
          <div className={`player-shell ${orientation}`}>
            <p id="video-dialog-title" className="modal-title">
              {active.title}
            </p>
            {active.kind === "embed" ? (
              frameSrc ? (
                <iframe
                  src={frameSrc}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <p className="modal-error">
                  This link is not a YouTube or Vimeo address the player can open.
                </p>
              )
            ) : fileSrc ? (
              <video
                src={fileSrc}
                poster={active.poster ? safeAssetSrc(active.poster) ?? undefined : undefined}
                controls
                playsInline
                autoPlay={!reduceMotion}
              />
            ) : (
              <p className="modal-error">
                This file path is not one the player can open. Use a path starting with / or an https link.
              </p>
            )}
            <p className="modal-caption">{active.caption}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
