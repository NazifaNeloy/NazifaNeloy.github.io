"use client";

import { useEffect } from "react";

/**
 * Plays each [data-reveal=""] block once, when you scroll to it, and lets the hero follow the mouse.
 * Blocks only hide after this has loaded, so nothing is ever stuck invisible.
 */
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocks = [...document.querySelectorAll<HTMLElement>('[data-reveal=""]')].filter(
      (block) => block.getBoundingClientRect().top > innerHeight,
    );
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "in";
          watcher.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -7% 0px" },
    );
    for (const block of blocks) {
      block.dataset.reveal = "wait";
      watcher.observe(block);
    }

    const hero = document.getElementById("hero");
    let frame = 0;
    const lean = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        hero?.style.setProperty("--mx", x.toFixed(3));
        hero?.style.setProperty("--my", y.toFixed(3));
      });
    };
    const follow = (e: PointerEvent) => {
      if (e.pointerType === "mouse") lean(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
    };
    const settle = () => lean(0, 0);
    hero?.addEventListener("pointermove", follow);
    hero?.addEventListener("pointerleave", settle);

    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
      hero?.removeEventListener("pointermove", follow);
      hero?.removeEventListener("pointerleave", settle);
      for (const block of blocks) if (block.dataset.reveal === "wait") block.dataset.reveal = "";
    };
  }, []);

  return null;
}
