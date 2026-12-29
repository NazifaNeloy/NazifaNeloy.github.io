import Image from "next/image";
import type { CSSProperties } from "react";
import Highlight, { Highlighted } from "@/components/Highlight";
import { site } from "@/lib/site";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Action({ href, primary, children }: { href: string | null; primary?: boolean; children: string }) {
  const shape = "inline-flex min-h-12 items-center rounded-lg px-4 text-base font-semibold sm:px-5 sm:text-[1.0625rem]";
  if (!href) {
    return (
      <span className={`${shape} border-2 border-dashed border-ink/50 bg-paper`}>{children}: soon</span>
    );
  }
  return (
    <a
      href={href}
      className={`${shape} press border-2 border-ink ${
        primary ? "bg-ink text-paper" : "bg-butter text-ink"
      }`}
    >
      {children}
    </a>
  );
}

function PersonalFile() {
  return (
    <div className="enter relative mt-6 rotate-[-0.7deg] sm:rotate-[-1.2deg] [--from:translateY(5rem)_rotate(3deg)] [--time:1.1s]" style={order(0)}>
      {/* Loose papers sticking out of the folder */}
      <div aria-hidden="true" style={order(5)} className="enter springy parallax grain absolute -bottom-5 left-6 h-40 w-3/5 -rotate-3 bg-violet shadow-paper [--depth:-12] [--from:translateY(-4rem)_rotate(3deg)]" />
      <div aria-hidden="true" style={order(6)} className="enter springy parallax grain absolute -right-3 bottom-10 h-52 w-1/2 rotate-6 bg-lemon shadow-paper [--depth:-18] [--from:translateX(-4rem)_rotate(-6deg)] xl:-right-5" />

      <p className="grain absolute -top-8 left-5 rounded-t-xl bg-pink px-5 pt-1 pb-4 font-hand text-xl">
        personal file
      </p>
      <div className="grain relative rounded-xl bg-pink p-3 pt-6 shadow-paper sm:p-7 sm:pt-9">
        <div className="lined relative rotate-[1.2deg] bg-paper pt-9 pr-3 pb-9 pl-11 sm:rotate-[2deg] shadow-paper sm:pt-[4.5rem] sm:pr-8 sm:pl-20">
          <span aria-hidden="true" className="absolute inset-y-0 left-8 w-0.5 bg-pink/60 sm:left-14" />
          {["top-10", "top-1/2", "bottom-10"].map((y) => (
            <span key={y} aria-hidden="true" className={`absolute left-2 size-4 rounded-full bg-pink shadow-inner sm:left-5 ${y}`} />
          ))}

          <h1 className="font-hand text-[2.75rem] leading-[3.375rem] min-[375px]:text-5xl min-[375px]:leading-[3.375rem] sm:text-7xl sm:leading-[4.5rem] xl:text-8xl xl:leading-[6.75rem]">
            hi, I&rsquo;m <span className="block"><Highlight>{site.name}</Highlight></span>
          </h1>
          <p className="mt-9 max-w-[30ch] font-hand text-[1.45rem] leading-9 min-[375px]:text-[1.6rem] xl:max-w-[36ch]"><Highlighted text={site.intro} /></p>
          <div className="mt-9 flex flex-wrap gap-2 sm:gap-3">
            <Action href={site.resume} primary>Resume</Action>
            <Action href={site.email && `mailto:${site.email}`}>Contact me</Action>
          </div>

          <figure style={order(5)} className="enter springy parallax absolute -top-10 -right-1 w-[6.25rem] rotate-6 min-[360px]:w-28 min-[375px]:w-32 bg-paper p-2 pb-1 text-center shadow-paper sm:-top-12 sm:-right-3 sm:w-56 sm:p-3 sm:pb-2 xl:w-64 [--depth:16] [--from:translateY(-7rem)_rotate(-16deg)]">
            <svg aria-hidden="true" viewBox="0 0 24 60" className="absolute -top-6 left-5 z-10 w-5 text-ink sm:w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 18v26a6 6 0 0 0 12 0V12a5 5 0 0 0-10 0v28a2 2 0 0 0 4 0V18" />
            </svg>
            <div className="grain flex aspect-[5/6] items-end justify-center overflow-hidden bg-cobalt pt-2">
              <Image
                src="/me-laptop.webp"
                alt="Nazifa sitting cross-legged with a laptop, looking surprised"
                width={1004}
                height={1506}
                sizes="(min-width: 1280px) 256px, (min-width: 640px) 224px, 128px"
                preload
                className="h-full w-auto max-w-none"
              />
            </div>
            <figcaption className="pt-1 font-hand text-lg leading-6 sm:text-2xl sm:leading-8">{site.brand}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

const bugNotes = [
  "bg-lemon -rotate-6",
  "bg-sky rotate-[7deg] translate-y-4",
  "bg-candy -rotate-3 -translate-y-1",
  "bg-teal rotate-[5deg] translate-y-1 xl:-translate-x-1",
  "bg-paper -rotate-[6deg] translate-y-3 xl:translate-x-1",
  "bg-orange rotate-[4deg] -translate-x-1",
];

function KnownBugs() {
  return (
    <div className="relative min-w-0">
      <div className="enter relative ml-1 w-fit -rotate-6 px-9 py-4" style={order(4)}>
        <svg aria-hidden="true" viewBox="0 0 240 90" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
          <path pathLength="1" className="draw" style={order(9)} d="M38 22C84-2 196 2 226 34c22 30-60 50-124 49C38 82-4 62 9 38 20 16 90 5 158 9" />
        </svg>
        <h2 className="font-hand text-3xl leading-none">Known bugs</h2>
      </div>
      <svg aria-hidden="true" viewBox="0 0 110 110" className="absolute top-1 left-52 w-14 xl:w-16" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength="1" className="draw" style={order(14)} d="M98 12C60 2 28 22 44 44s44-2 26-18S14 40 20 88M6 72l14 18 18-14" />
      </svg>
      {/* Phones swipe through a messy row of notes, bigger screens see them all */}
      <ul className="max-sm:no-scrollbar max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:px-5 max-sm:pt-7 max-sm:pb-9 sm:mt-3 sm:grid sm:w-fit sm:grid-cols-3">
        {site.bugs.map((bug, i) => (
          <li key={bug} className="enter springy parallax -m-1 hover:z-10 max-sm:w-46 max-sm:shrink-0 max-sm:snap-start [--from:translateY(-4rem)_rotate(14deg)_scale(1.2)]"
            style={{ "--i": 6 + i, "--depth": i % 2 ? 20 : 9 } as CSSProperties}>
            <p
              className={`tape grain relative grid h-42 place-content-center p-3 text-center text-balance font-hand text-[1.7rem] leading-[1.9rem] sm:size-36 sm:text-[1.4rem] sm:leading-[1.6rem] xl:size-[8.5rem] xl:text-[1.3rem] xl:leading-6 shadow-paper transition-transform duration-600 ease-spring hover:scale-112 hover:rotate-0 ${bugNotes[i % bugNotes.length]}`}
            >
              {bug}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" data-reveal="in" className="desk relative isolate overflow-clip px-4 pt-5 pb-5 sm:px-8 sm:pb-16 xl:flex xl:min-h-[calc(100svh-4rem)] xl:items-center xl:pb-20">
      <Image src="/stickers/gear.webp" alt="" width={298} height={300} sizes="112px" style={order(9)} className="enter springy parallax absolute top-20 -right-8 -z-10 hidden w-28 rotate-12 [--depth:40] [--from:translateX(8rem)_rotate(160deg)] xl:block" />
      <Image src="/stickers/game.webp" alt="" width={276} height={188} sizes="128px" style={order(10)} className="enter springy parallax absolute bottom-6 -left-8 -z-10 hidden w-32 -rotate-12 [--depth:34] [--from:translateX(-9rem)_rotate(-60deg)] xl:block" />

      <div className="mx-auto w-full max-w-6xl">
        <div className="mt-3 grid grid-cols-1 items-center gap-10 sm:mt-8 sm:gap-12 xl:mt-0 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] xl:gap-14">
          <PersonalFile />
          <KnownBugs />
        </div>
      </div>
    </section>
  );
}
