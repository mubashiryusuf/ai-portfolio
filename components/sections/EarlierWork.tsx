"use client";

import { Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import { SplitWords } from "@/components/ui/SplitWords";
import { earlierProjects, type EarlierProject } from "@/data/projects";
import { ui } from "@/data/ui";

/**
 * Desktop: the gallery pins and slides sideways as you scroll (see motion-effects.ts).
 * Touch and reduced motion: a normal swipeable row or grid. Click a card for the full image.
 */
export function EarlierWork() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<EarlierProject>(earlierProjects[0]);

  return (
    <div
      data-gallery
      className="gallery mt-20 md:mt-28"
      style={{ "--count": earlierProjects.length } as React.CSSProperties}
    >
      <div className="gallery-pin">
        <h3 className="container-page mb-8 text-3xl sm:text-5xl">
          <SplitWords text={ui.earlierWork} />
        </h3>
        <div className="gallery-viewport">
          <ul data-gallery-track className="gallery-track">
            {earlierProjects.map((project) => (
              <li key={project.slug} className="gallery-card">
                <button
                  type="button"
                  onClick={() => {
                    setSelected(project);
                    dialogRef.current?.showModal();
                  }}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-[#0d0f1b] text-left transition-colors hover:border-accent-3/60"
                >
                  <span className="relative block aspect-[16/10] w-full overflow-hidden bg-white/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image.src}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                      decoding="async"
                      alt=""
                      className="size-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-accent text-bg opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Expand className="size-4" />
                    </span>
                  </span>
                  <span className="block p-5 sm:p-6">
                    <span className="block text-sm text-accent-3">{project.kind}</span>
                    <span className="mt-1 block font-display text-xl font-semibold tracking-tight sm:text-2xl">
                      <span className="sr-only">{ui.viewProject} </span>
                      {project.name}
                    </span>
                    <span className="mt-2 block text-muted">{project.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selected.name}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="sheet glass-solid m-auto max-h-[92dvh] w-[min(64rem,calc(100vw-2rem))] overflow-y-auto rounded-card p-0 text-text"
      >
        <div className="flex items-center justify-between gap-4 p-4 pl-6">
          <p className="font-display text-xl font-semibold tracking-tight">{selected.name}</p>
          <button
            type="button"
            aria-label={ui.closeProject}
            onClick={() => dialogRef.current?.close()}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-accent-3"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={selected.image.src}
          width={selected.image.width}
          height={selected.image.height}
          loading="lazy"
          alt={selected.image.alt}
          className="mx-auto max-h-[72dvh] w-auto max-w-full object-contain"
        />
        <p className="p-6 text-muted">{selected.description}</p>
      </dialog>
    </div>
  );
}
