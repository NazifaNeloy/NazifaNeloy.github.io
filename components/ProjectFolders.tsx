"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Highlight from "@/components/Highlight";
import { folders, type Folder, type Project } from "@/lib/projects";

function FolderShape({ folder }: { folder: Folder }) {
  const { colour, projects } = folder;
  return (
    <span className="relative isolate block pt-12" aria-hidden="true">
      <span className={`absolute top-7 left-0 -z-20 h-16 w-2/5 rounded-t-xl brightness-85 ${colour}`} />
      <span className={`absolute inset-x-0 top-10 -z-20 h-20 rounded-t-xl brightness-85 ${colour}`} />
      {projects.map((p, i) => (
        <span
          key={p.name}
          className={`grain absolute top-1 -z-10 h-28 bg-paper px-1 pt-2 text-center font-hand text-base leading-5 sm:top-3 sm:text-lg shadow-paper transition-transform duration-600 ease-spring group-hover:-translate-y-6 group-focus-visible:-translate-y-6 group-active:-translate-y-4 ${
            projects.length > 1 ? "w-[43%]" : "w-3/5"
          } ${i ? "right-[5%] rotate-6" : "left-[5%] -rotate-6"}`}
        >
          {p.name}
        </span>
      ))}
      <span className={`grain mt-3 block h-28 origin-bottom rounded-xl shadow-paper transition-transform duration-600 ease-spring group-hover:[transform:perspective(40rem)_rotateX(-22deg)] group-focus-visible:[transform:perspective(40rem)_rotateX(-22deg)] group-active:[transform:perspective(40rem)_rotateX(-22deg)] sm:h-36 ${colour}`} />
    </span>
  );
}

function ProjectCard({ project, place }: { project: Project; place: number }) {
  const link = "press inline-flex min-h-11 grow items-center justify-center rounded-lg border-2 border-ink px-3 text-base font-semibold sm:grow-0 sm:px-4 sm:text-[1.0625rem]";
  return (
    <li style={{ "--i": place } as CSSProperties} className="enter lined bg-paper p-5 shadow-paper [--lines:1rem] sm:p-6 sm:[--lines:1.25rem]">
      <h3 className="font-display text-2xl leading-9">{project.name}</h3>
      <p className="leading-9">{project.what}</p>
      <p className="font-hand text-xl leading-9">Made with {project.madeWith.join(", ")}</p>
      {project.note && <p className="leading-9">{project.note}</p>}
      <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
        {project.live && (
          <a href={project.live} className={`${link} bg-ink text-paper`}>
            Try {project.name}
          </a>
        )}
        {project.code && (
          <a href={project.code} className={`${link} bg-butter`}>
            See the code<span className="sr-only"> for {project.name}</span>
          </a>
        )}
      </div>
    </li>
  );
}

export default function ProjectFolders() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Folder>(folders[0]);

  function openFolder(e: MouseEvent<HTMLElement>, folder: Folder) {
    const box = e.currentTarget.getBoundingClientRect();
    dialog.current?.style.setProperty("--from-x", `${Math.round(box.x + box.width / 2 - innerWidth / 2)}px`);
    dialog.current?.style.setProperty("--from-y", `${Math.round(box.y + box.height / 2 - innerHeight / 2)}px`);
    setCurrent(folder);
    dialog.current?.showModal();
  }

  return (
    <section id="projects" className="grain scroll-mt-16 overflow-clip bg-paper px-4 py-14 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div data-reveal="">
          <h2 className="enter font-display text-4xl leading-tight sm:text-6xl">
            Things I <Highlight colour="green">actually built</Highlight>
          </h2>
          <p className="enter mt-3 text-lg sm:mt-5" style={{ "--i": 2 } as CSSProperties}>Pick a folder.</p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-7 sm:mt-10 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-10">
          {folders.map((folder, i) => {
            const count = folder.projects.length;
            const label = (
              <>
                <FolderShape folder={folder} />
                <span className="mt-3 block font-display text-xl leading-tight sm:mt-4 sm:text-2xl">{folder.name}</span>
                <span className="block font-hand text-xl">
                  {count ? `${count} ${count === 1 ? "project" : "projects"}` : "coming soon"}
                </span>
              </>
            );
            return (
              <li key={folder.name} data-reveal="" className="text-center">
                <div
                  className={`enter springy ${i % 2 ? "[--from:translateY(7rem)_rotate(9deg)]" : "[--from:translateY(7rem)_rotate(-9deg)]"}`}
                  style={{ "--i": i % 3 } as CSSProperties}
                >
                  {count ? (
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      className="group w-full cursor-pointer rounded-xl"
                      onClick={(e) => openFolder(e, folder)}
                    >
                      {label}
                    </button>
                  ) : (
                    label
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="folder-name"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="folder-sheet m-auto max-h-[88svh] w-[min(100%-1.5rem,42rem)] overflow-y-auto overscroll-contain rounded-xl text-ink"
      >
        <div className={`grain p-4 sm:p-7 ${current.colour}`}>
          {/* Stays put while you scroll, so Close is always in reach */}
          <div className={`grain sticky top-0 z-10 -mx-4 -mt-4 flex items-center justify-between gap-4 px-4 py-3 sm:-mx-7 sm:-mt-7 sm:px-7 sm:pt-7 sm:pb-5 ${current.colour}`}>
            <h2 id="folder-name" className="font-display text-3xl sm:text-4xl">{current.name}</h2>
            <form method="dialog">
              <button className="press min-h-11 cursor-pointer rounded-lg border-2 border-ink bg-paper px-4 font-semibold">Close</button>
            </form>
          </div>
          <ul data-reveal="in" className="mt-1 grid gap-4 sm:mt-0 sm:gap-5">
            {current.projects.map((project, i) => (
              <ProjectCard key={project.name} project={project} place={2 + i} />
            ))}
          </ul>
        </div>
      </dialog>
    </section>
  );
}
