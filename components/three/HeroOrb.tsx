"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import type { HeroShape } from "@/data/profile";
import { useMedia } from "@/lib/use-media";

const OrbScene = dynamic(() => import("./OrbScene"), { ssr: false });

/** If WebGL is unavailable, keep showing the still image. */
class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function isCapableDevice() {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // Some browsers offer WebGL drawn by the processor, which is too slow for this scene.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
}

const headlineWords = () => document.querySelectorAll<HTMLElement>("[data-shape-word]");

/** Lights up the headline words that match the shape on screen. */
function markWords(shape: HeroShape | null) {
  for (const word of headlineWords()) {
    word.toggleAttribute("data-active", word.dataset.shapeWord === shape);
  }
}

/**
 * Shows the still network first. On capable desktops it then swaps in the particle scene, which
 * morphs between the things named in the headline. Hovering a word calls up its shape.
 */
export function HeroOrb({ fallback }: { fallback: React.ReactNode }) {
  const allowed = useMedia(
    "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const container = useRef<HTMLDivElement>(null);
  const requested = useRef<HeroShape | null>(null);
  const [capable, setCapable] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const show3d = allowed && capable;

  useEffect(() => {
    if (!allowed) return;
    // Start once the page has loaded and gone quiet, so WebGL setup doesn't compete with it.
    let idle = 0;
    const begin = () => setCapable(isCapableDevice());
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(begin, { timeout: 2000 });
      } else {
        begin();
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, [allowed]);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!show3d || !ready) return;
    markWords("agents");
    const enter = (e: PointerEvent) => {
      requested.current = (e.currentTarget as HTMLElement).dataset.shapeWord as HeroShape;
    };
    const leave = () => {
      requested.current = null;
    };
    const words = [...headlineWords()];
    for (const word of words) {
      word.addEventListener("pointerenter", enter);
      word.addEventListener("pointerleave", leave);
    }
    return () => {
      markWords(null);
      requested.current = null;
      for (const word of words) {
        word.removeEventListener("pointerenter", enter);
        word.removeEventListener("pointerleave", leave);
      }
    };
  }, [show3d, ready]);

  return (
    <div ref={container} className="absolute inset-0">
      <div className={`transition-opacity duration-700 ${show3d && ready ? "opacity-0" : ""}`}>
        {fallback}
      </div>
      {show3d && (
        <SceneBoundary>
          <OrbScene
            active={visible}
            requested={requested}
            onShape={markWords}
            onReady={() => setReady(true)}
          />
        </SceneBoundary>
      )}
    </div>
  );
}
