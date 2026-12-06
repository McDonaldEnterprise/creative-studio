"use client";

import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/content";
import { safeAssetSrc } from "@/lib/media";
import { useScrollLock } from "@/lib/use-scroll-lock";

export function ImageGallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = index !== null;
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIndex(null);
        opener.current?.focus();
      }
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const delta = event.key === "ArrowRight" ? 1 : -1;
        setIndex((current) => {
          if (current === null || items.length === 0) return current;
          return (current + delta + items.length) % items.length;
        });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  function show(nextIndex: number) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIndex(nextIndex);
  }

  function close() {
    setIndex(null);
    opener.current?.focus();
  }

  function step(delta: number) {
    setIndex((current) => {
      if (current === null || items.length === 0) return current;
      return (current + delta + items.length) % items.length;
    });
  }

  if (items.length === 0) {
    return <p className="empty">No images yet. Add one in content/gallery.json.</p>;
  }

  const active = index !== null ? items[index] : null;
  const activeSrc = active ? safeAssetSrc(active.src) : null;

  return (
    <>
      <div className="masonry">
        {items.map((item, itemIndex) => {
          const src = safeAssetSrc(item.src);
          return (
            <figure key={item.id}>
              <button type="button" onClick={() => show(itemIndex)}>
                {src ? (
                  <img src={src} alt={item.alt} width={item.width} height={item.height} loading="lazy" />
                ) : (
                  <span className="thumb-fallback tall">{item.alt}</span>
                )}
              </button>
              <figcaption>
                {item.placeholder ? <span className="chip">Placeholder</span> : null}
                <span>{item.title}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {active ? (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button ref={closeRef} type="button" className="modal-close" onClick={close}>
            Close
          </button>
          <figure className="lightbox">
            {activeSrc ? (
              <img src={activeSrc} alt={active.alt} />
            ) : (
              <p className="modal-error">This image path is not one the page can open.</p>
            )}
            <figcaption id="image-dialog-title">{active.title}</figcaption>
          </figure>
          <div className="modal-nav">
            <button type="button" onClick={() => step(-1)}>
              Prev
            </button>
            <button type="button" onClick={() => step(1)}>
              Next
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
