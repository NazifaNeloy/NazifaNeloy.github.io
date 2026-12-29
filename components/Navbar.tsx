"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#tools", label: "Tools" },
  { href: "#projects", label: "Projects" },
  { href: "#join", label: "Join" },
];

export default function Navbar() {
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  // Slides the yellow pill under a link, or fades it out when there is none
  const slideTo = useCallback((href: string | null) => {
    if (!list.current || !pill.current) return;
    const link = list.current.querySelector<HTMLElement>(`a[href="${href}"]`);
    pill.current.style.opacity = link ? "1" : "0";
    if (!link) return;
    const right = list.current.offsetWidth - link.offsetLeft - link.offsetWidth;
    pill.current.style.clipPath = `inset(0 ${right}px 0 ${link.offsetLeft}px round 0.5rem)`;
  }, []);

  // The section in the middle of the screen is the current one
  useEffect(() => {
    let active: string | null = null;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (!e.isIntersecting && active === `#${e.target.id}`) active = null;
        for (const e of entries) if (e.isIntersecting) active = `#${e.target.id}`;
        setCurrent(active);
        slideTo(active);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { href } of links) {
      const section = document.querySelector(href);
      if (section) watcher.observe(section);
    }
    return () => watcher.disconnect();
  }, [slideTo]);

  return (
    <header className="grain sticky top-0 z-40 border-b-2 border-ink bg-paper px-4 sm:px-8">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3">
        <a href="#top" className="press flex min-h-11 items-center rounded font-display text-xl sm:text-2xl">
          {site.brand}
        </a>
        <div className="relative -mr-2.5 sm:mr-0" onPointerLeave={() => slideTo(current)} onBlur={() => slideTo(current)}>
          <span
            ref={pill}
            aria-hidden="true"
            className="absolute inset-0 bg-butter opacity-0 transition-[clip-path,opacity] duration-500 ease-soft"
          />
          <ul ref={list} className="relative flex sm:gap-2">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={current === href ? "location" : undefined}
                  onPointerEnter={() => slideTo(href)}
                  onFocus={() => slideTo(href)}
                  className="flex min-h-11 items-center rounded-lg px-2.5 font-semibold whitespace-nowrap sm:px-4"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
