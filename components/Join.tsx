import Image from "next/image";
import type { CSSProperties } from "react";
import Highlight from "@/components/Highlight";
import { site } from "@/lib/site";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Join() {
  return (
    <section id="join" className="grain scroll-mt-16 overflow-clip bg-lemon px-4 py-14 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-9 sm:gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="" className="relative isolate mx-auto w-full max-w-[19rem] px-5 pt-8 sm:max-w-lg sm:pt-10">
          <div aria-hidden="true" className="enter absolute inset-x-5 top-0 bottom-8 -z-10 overflow-clip rounded-t-[4rem] bg-pink px-5 pt-4 [--from:translateY(10rem)]">
            <p style={order(4)} className="enter springy -rotate-6 font-display [--from:translateY(9rem)_rotate(14deg)] text-[6rem] leading-[0.85] text-butter sm:text-[11rem]">
              join <span className="block">us</span>
            </p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 110 110" className="absolute top-3 right-7 w-10 sm:right-9 sm:w-20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path pathLength="1" className="draw" style={order(14)} d="M98 12C60 2 28 22 44 44s44-2 26-18S14 40 20 88M6 72l14 18 18-14" />
          </svg>
          <Image
            src="/me-laptop.webp"
            alt="Nazifa sitting cross-legged with a laptop"
            width={1004}
            height={1506}
            sizes="(min-width: 640px) 380px, 260px"
            style={order(5)}
            className="enter springy mx-auto w-[78%] [--from:translateY(12rem)]"
          />
          <div className="grain relative -mx-5 -mt-2 h-11 rounded-md bg-paper shadow-paper" />
        </div>

        <div data-reveal="">
          <h2 className="enter font-display text-4xl leading-tight sm:text-6xl">
            Join the club, <Highlight>for free</Highlight>
          </h2>
          <p className="enter mt-4 max-w-[42ch] text-lg sm:mt-6" style={order(2)}>
            Sign-ups open soon. You&rsquo;ll get my new tools and projects by email when they&rsquo;re ready.
          </p>
          {site.email && (
            <div className="enter" style={order(4)}>
              <p className="mt-6 font-hand text-2xl">Got an idea already? Get in line.</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex min-h-12 items-center rounded-lg border-2 border-ink bg-ink px-5 font-semibold text-paper press"
              >
                Email me your idea
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
