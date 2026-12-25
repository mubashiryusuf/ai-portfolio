"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { marqueeStack } from "@/data/skills";
import { ui } from "@/data/ui";

export function TechMarquee() {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  const list = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      aria-label={copy ? undefined : ui.techStack}
      className={`flex shrink-0 items-center gap-8 px-4 md:gap-14 md:px-7 ${copy ? "marquee-copy" : ""}`}
    >
      {marqueeStack.map((name, i) => (
        <li
          key={name}
          className={`marquee-item whitespace-nowrap font-display text-4xl font-semibold tracking-tight md:text-6xl ${i % 2 ? "marquee-outline" : ""}`}
        >
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee relative border-y border-line bg-bg/60" data-paused={paused}>
      <div className="overflow-hidden py-7 md:py-10">
        <div data-skew className="will-change-transform">
          <div className="marquee-track">
            {list(false)}
            {list(true)}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? ui.playMarquee : ui.pauseMarquee}
        className="marquee-toggle glass-solid absolute bottom-0 right-4 grid size-11 translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:text-text"
      >
        <Icon className="size-4" aria-hidden />
      </button>
    </div>
  );
}
