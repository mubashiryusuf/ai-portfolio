"use client";

import { useEffect } from "react";
import { useMedia } from "@/lib/use-media";

/**
 * On small screens CSS skips the layout of off-screen sections while the page loads.
 * Lay them out on the first interaction, before any tap can turn into an anchor jump,
 * so jumps use real heights. Links that arrive with a #section are handled in CSS (:target).
 */
function layOutSections() {
  const events = ["pointerdown", "keydown", "wheel", "scroll"] as const;
  const stop = () => events.forEach((name) => window.removeEventListener(name, layOut));
  const layOut = () => {
    stop();
    for (const section of document.querySelectorAll<HTMLElement>(".page-section")) {
      section.style.contentVisibility = "visible";
    }
  };

  events.forEach((name) => window.addEventListener(name, layOut, { passive: true }));
  return stop;
}

/**
 * Loads Motion after hydration and starts the page effects. Also draws the scroll progress bar.
 *
 * These effects write inline styles to server-rendered elements, so the whole page must hydrate
 * first. Don't wrap sections in <Suspense>: they would hydrate later and report mismatches.
 */
export function MotionEffects() {
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  // Restart when the layout switches between pinned and flowing.
  const roomy = useMedia("(min-width: 1024px) and (min-height: 680px)");

  useEffect(layOutSections, []);

  useEffect(() => {
    let stop: VoidFunction | undefined;
    let cancelled = false;
    import("./motion-effects")
      .then(({ startMotionEffects }) => {
        if (!cancelled) stop = startMotionEffects(reducedMotion);
      })
      .catch(() => {
        // Never leave content hidden because an animation chunk failed to load.
        document.documentElement.classList.add("no-motion");
      });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [reducedMotion, roomy]);

  return (
    <div
      data-scroll-progress
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
