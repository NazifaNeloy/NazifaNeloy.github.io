import type { CSSProperties } from "react";
import { site } from "@/lib/site";

export default function Footer() {
  const links = [...site.socials, { name: "Email", url: site.email && `mailto:${site.email}` }];

  return (
    <footer className="on-dark overflow-clip bg-wine px-4 pt-10 pb-[calc(2rem+env(safe-area-inset-bottom))] text-paper sm:py-12 sm:px-8">
      <div data-reveal="" className="mx-auto flex max-w-6xl flex-col gap-5 sm:gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="enter font-display text-4xl sm:text-5xl">{site.brand}</p>
          <p className="enter mt-2 font-hand text-2xl" style={{ "--i": 2 } as CSSProperties}>Still running. 47 tabs open.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ul aria-label="Find me on" className="-mx-2 flex flex-wrap sm:-mx-3">
            {links.map(
              ({ name, url }, i) =>
                url && (
                  <li key={name} className="enter" style={{ "--i": 3 + i } as CSSProperties}>
                    <a href={url} className="press flex min-h-11 items-center px-2 sm:px-3 font-semibold underline underline-offset-4 hover:text-butter">
                      {name}
                    </a>
                  </li>
                ),
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
