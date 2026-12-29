"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import Highlight from "@/components/Highlight";
import { tools, type Tool } from "@/lib/tools";

// Back to front: deep wine fading to soft pink. `text` keeps every label readable.
const shades = [
  { folder: "#4a1230", text: "text-paper" },
  { folder: "#6e1a43", text: "text-paper" },
  { folder: "#97265b", text: "text-paper" },
  { folder: "#ff5c9a", text: "text-ink" },
  { folder: "#ff93bb", text: "text-ink" },
  { folder: "#ffc3d8", text: "text-ink" },
];

// Nobody stacks folders perfectly straight
const tilt = ["rotate-[-0.4deg]", "translate-x-0.5 rotate-[0.35deg]", "-translate-x-0.5 rotate-[-0.2deg]", "translate-x-1 rotate-[0.3deg]", "-translate-x-1 rotate-[-0.35deg]", "rotate-[0.25deg]"];

// Phones alternate two tab positions, bigger screens use three.
// A tab on the very edge loses its outer curve, and its folder loses that round corner.
const tabPlace = [
  { tab: "ml-0 before:hidden", body: "rounded-tl-none" },
  { tab: "ml-[42%] after:hidden sm:ml-[32%] sm:after:block", body: "rounded-tr-none sm:rounded-tr-xl" },
  { tab: "ml-0 before:hidden sm:ml-[64%] sm:before:block sm:after:hidden", body: "rounded-tl-none sm:rounded-tl-xl sm:rounded-tr-none" },
  { tab: "ml-[42%] after:hidden sm:ml-0 sm:before:hidden sm:after:block", body: "rounded-tr-none sm:rounded-tl-none sm:rounded-tr-xl" },
  { tab: "ml-0 before:hidden sm:ml-[32%] sm:before:block", body: "rounded-tl-none sm:rounded-tl-xl" },
  { tab: "ml-[42%] after:hidden sm:ml-[64%]", body: "rounded-tr-none" },
];

function Sticker({ name }: { name: Tool["sticker"] }) {
  if (name === "grave") {
    return (
      <span aria-hidden="true" className="grid h-24 w-20 place-content-center rounded-t-full border-4 border-paper bg-[#a9a3b5] text-center font-hand text-xl leading-5 text-ink">
        RIP
        <span>v1.0</span>
      </span>
    );
  }
  return <Image src={`/stickers/${name}.webp`} alt="" width={200} height={200} sizes="130px" className="h-20 w-auto object-contain sm:h-24" />;
}

const wire = "M6 18v26a6 6 0 0 0 12 0V12a5 5 0 0 0-10 0v28a2 2 0 0 0 4 0V18";

function Clip({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 60" className={`absolute w-5 drop-shadow-[1px_2px_1px_rgb(36_18_31/0.5)] ${className}`} fill="none" strokeLinecap="round">
      <path d={wire} stroke="#5d5866" strokeWidth="3" />
      <path d={wire} stroke="#e9e6ee" strokeWidth="1.2" transform="translate(-0.5 -0.4)" />
    </svg>
  );
}

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default function ToolStack() {
  const [open, setOpen] = useState<string[]>([]);
  const [allAtOnce, setAllAtOnce] = useState(false); // opens or closes the folders one after another
  const allOpen = open.length === tools.length;

  const toggle = (name: string) => {
    setAllAtOnce(false);
    setOpen(open.includes(name) ? open.filter((n) => n !== name) : [...open, name]);
  };
  const toggleAll = () => {
    setAllAtOnce(true);
    setOpen(allOpen ? [] : tools.map((t) => t.name));
  };

  return (
    <section id="tools" className="grain scroll-mt-16 overflow-clip bg-sky px-4 py-14 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div data-reveal="">
          <h2 className="enter font-display text-4xl leading-tight sm:text-6xl">
            I packed you <Highlight colour="pink">free tools</Highlight>
          </h2>
          <p className="enter mt-3 max-w-[45ch] text-lg sm:mt-5" style={order(2)}>I&rsquo;m making these one by one. Pull a tab to see what&rsquo;s inside.</p>
        </div>

        <div data-reveal="" className="relative isolate mx-auto mt-28 max-w-3xl sm:mt-32">
          <Image src="/stickers/cat.webp" alt="" width={330} height={422} sizes="112px" style={order(11)} className="enter springy absolute -top-20 left-[16%] -z-10 w-20 [--from:translateY(7rem)] sm:left-[42%] sm:w-24" />

          <ul>
            {tools.map((tool, i) => {
              const { name, what, sticker, href } = tool;
              const isOpen = open.includes(name);
              const { folder, text } = shades[i % shades.length];
              const place = tabPlace[i % tabPlace.length];
              return (
                <li key={name} className={`folder enter relative transition-[translate] duration-500 ease-spring [--from:translateY(9rem)] ${isOpen ? "" : "hover:-translate-y-1.5"} ${i ? "-mt-16" : ""} ${tilt[i % tilt.length]} ${text}`} style={{ "--folder": folder, "--i": i, "--wait": allAtOnce ? `${i * 60}ms` : "0ms" } as CSSProperties}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`tool-${i}`}
                    onClick={() => toggle(name)}
                    className={`folder-tab card-stock group flex h-13 w-[58%] cursor-pointer px-2.5 pt-2 pb-1.5 text-left font-hand text-lg leading-none max-[359px]:text-[0.95rem] sm:w-[36%] sm:px-4 sm:text-2xl ${place.tab}`}
                  >
                    {/* The paper label stuck on the tab */}
                    <span className="grain pointer-events-none flex w-full items-center rounded-[3px] border-t-4 border-(--folder) bg-paper px-2 text-ink shadow-[0_1px_2px_rgb(36_18_31/0.45)] group-hover:underline sm:px-3">
                      {name}
                    </span>
                  </button>
                  <div className={`folder-body card-stock ${place.body}`}>
                    <span aria-hidden="true" className="pages" />
                    <div className="folder-front card-stock pb-18">
                      <div id={`tool-${i}`} inert={!isOpen} className={`drawer [--i:0] ${isOpen ? "drawer-open" : ""}`}>
                        <div className="overflow-hidden">
                          <div className={`flex items-center justify-between gap-5 px-5 pt-5 sm:px-8 ${i === tools.length - 1 ? "pb-16" : "pb-3"}`}>
                            <div className="drawer-item">
                              <p className="max-w-[26ch] text-lg leading-snug sm:text-xl">{what}</p>
                              {href ? (
                                <a href={href} className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                                  Open {name}
                                </a>
                              ) : (
                                <p className="mt-2 font-hand text-2xl leading-none">coming soon</p>
                              )}
                            </div>
                            <span className="drawer-item shrink-0 rotate-3 bg-paper p-3 shadow-paper [--i:1]">
                              <Sticker name={sticker} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="folder enter relative -mt-12 text-ink [--from:translateY(9rem)]" style={{ "--folder": "#f8ead0", "--i": 6 } as CSSProperties}>
            <div style={order(13)} className="enter springy absolute -top-20 left-3 -z-0 [--from:translateY(6rem)_rotate(12deg)] w-28 -rotate-[10deg] bg-paper p-2 pb-6 shadow-paper sm:left-6 sm:w-36">
              <Image src="/me-wave.jpg" alt="" width={720} height={800} sizes="144px" className="aspect-square w-full object-cover object-top" />
            </div>
            <Clip className="-top-7 left-1 z-10 -rotate-12 sm:left-3" />
            <div className="folder-front card-stock creases rounded-b-md px-6 pt-14 pb-14 sm:px-12 sm:pt-36 sm:pb-16">
              <p className="font-display text-5xl leading-[0.95] sm:text-7xl">
                Free tools, <span className="block">for you.</span>
              </p>
              <button
                type="button"
                onClick={toggleAll}
                className="mt-6 min-h-12 sm:mt-7 cursor-pointer rounded-lg border-2 border-ink bg-ink px-5 font-semibold text-paper press"
              >
                {allOpen ? "Close every folder" : "Open every folder"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
