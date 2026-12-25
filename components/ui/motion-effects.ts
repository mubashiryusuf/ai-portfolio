import { animate, inView, scroll, stagger } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;
const MAGNETIC_PULL = 0.22;
/** Sticky offset of .stack-card in globals.css, in pixels. */
const STACK_TOP = 112;
/** Must match the pinned-layout media query in globals.css. */
const PINNED_QUERY =
  "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";

/**
 * Scroll and pointer effects for server-rendered markup, driven by data attributes, so the
 * sections stay plain HTML and need no hydration. Returns a cleanup function.
 */
export function startMotionEffects(reducedMotion: boolean) {
  const cleanups: VoidFunction[] = [];

  const page = document.querySelector<HTMLElement>("[data-scroll-progress]");
  if (page) {
    cleanups.push(
      scroll((progress: number) => {
        page.style.transform = `scaleX(${progress})`;
      }),
    );
  }

  for (const line of document.querySelectorAll<HTMLElement>("[data-scroll-line]")) {
    if (reducedMotion) {
      line.style.transform = "none";
      continue;
    }
    cleanups.push(
      scroll(
        (progress: number) => {
          line.style.transform = `scaleY(${progress})`;
        },
        { target: line.parentElement!, offset: ["start 65%", "end 65%"] },
      ),
    );
  }

  // With reduced motion the CSS already shows everything, and pointer effects stay off.
  if (reducedMotion) return () => cleanups.forEach((stop) => stop());

  for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
    cleanups.push(
      inView(
        el,
        () => {
          animate(
            el,
            { opacity: [0, 1], y: [28, 0] },
            { duration: 0.7, delay: Number(el.dataset.reveal) || 0, ease: EASE },
          );
        },
        { margin: "0px 0px -80px 0px" },
      ),
    );
  }

  startTextEffects(cleanups);
  startWorkEffects(cleanups);
  cleanups.push(startMarqueeSkew());

  // Looping illustrations play only while visible.
  for (const el of document.querySelectorAll<HTMLElement>("[data-play-in-view]")) {
    cleanups.push(
      inView(el, () => {
        el.dataset.playing = "";
        return () => delete el.dataset.playing;
      }),
    );
  }

  for (const el of document.querySelectorAll<HTMLElement>("[data-timeline-item]")) {
    cleanups.push(
      inView(
        el,
        () => {
          el.dataset.lit = "";
          return () => delete el.dataset.lit;
        },
        // Lit while its top is above the point the glowing line has reached.
        { margin: "100000px 0px -35% 0px" },
      ),
    );
  }

  for (const list of document.querySelectorAll<HTMLElement>("[data-stagger]")) {
    cleanups.push(
      inView(
        list,
        () => {
          animate(
            [...list.children],
            { opacity: [0, 1], scale: [0.7, 1], y: [18, 0] },
            { type: "spring", stiffness: 260, damping: 20, delay: stagger(0.045) },
          );
        },
        { margin: "0px 0px -60px 0px" },
      ),
    );
  }

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    cleanups.push(startPointerEffects());
  }

  return () => cleanups.forEach((stop) => stop());
}

function startTextEffects(cleanups: VoidFunction[]) {
  // Headings: words rise out of a mask.
  for (const heading of document.querySelectorAll<HTMLElement>("[data-split]")) {
    cleanups.push(
      inView(
        heading,
        () => {
          animate(
            [...heading.querySelectorAll(".split-word > span")],
            { y: ["115%", "0%"], rotate: [6, 0] },
            { duration: 0.9, delay: stagger(0.07), ease: EASE },
          );
        },
        { margin: "0px 0px -60px 0px" },
      ),
    );
  }

  // Bio: words light up as the paragraph scrolls past.
  for (const paragraph of document.querySelectorAll<HTMLElement>("[data-scroll-words]")) {
    const words = [...paragraph.querySelectorAll<HTMLElement>("[data-word]")];
    let head = 0;
    cleanups.push(
      scroll(
        (progress: number) => {
          // Words stay lit once read, also when scrolling back up.
          head = Math.max(head, progress * (words.length + 6));
          words.forEach((word, i) => {
            word.style.opacity = String(Math.min(1, Math.max(0.52, (head - i) / 6)));
          });
        },
        { target: paragraph, offset: ["start 88%", "end 55%"] },
      ),
    );
  }

  // "5+ years": count up to the number already in the text.
  for (const el of document.querySelectorAll<HTMLElement>("[data-count]")) {
    const text = el.textContent ?? "";
    const target = parseInt(text, 10);
    if (Number.isNaN(target)) continue;
    const rest = text.slice(String(target).length);
    cleanups.push(
      inView(
        el,
        () => {
          animate(0, target, {
            duration: 1.4,
            delay: 0.2,
            ease: "easeOut",
            onUpdate: (value) => {
              el.textContent = Math.round(value) + rest;
            },
          });
        },
        { margin: "0px 0px -80px 0px" },
      ),
    );
    cleanups.push(() => {
      el.textContent = text;
    });
  }
}

function startWorkEffects(cleanups: VoidFunction[]) {
  // Screenshots settle from a slight zoom.
  for (const image of document.querySelectorAll<HTMLElement>("[data-zoom]")) {
    cleanups.push(
      scroll(
        (progress: number) => {
          image.style.transform = `scale(${1.18 - progress * 0.18})`;
        },
        { target: image.parentElement!, offset: ["start end", "center center"] },
      ),
    );
  }

  const pinned = window.matchMedia(PINNED_QUERY);
  if (!pinned.matches) return;

  // A featured card shrinks back as the next one slides over it.
  const cards = [...document.querySelectorAll<HTMLElement>("[data-stack-card]")];
  cards.slice(0, -1).forEach((card, i) => {
    const inner = card.firstElementChild as HTMLElement;
    const next = cards[i + 1];
    cleanups.push(
      // Measured live: the cards are sticky, so their offsets change while scrolling.
      scroll(() => {
        const travelled = window.innerHeight - next.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, travelled / (window.innerHeight - STACK_TOP)));
        inner.style.scale = String(1 - progress * 0.07);
        inner.style.filter = progress > 0 ? `brightness(${1 - progress * 0.55})` : "";
      }),
      () => {
        inner.style.scale = "";
        inner.style.filter = "";
      },
    );
  });

  // Earlier work moves sideways while its section is pinned.
  for (const gallery of document.querySelectorAll<HTMLElement>("[data-gallery]")) {
    const track = gallery.querySelector<HTMLElement>("[data-gallery-track]")!;
    const distance = () => track.scrollWidth - track.parentElement!.clientWidth;
    cleanups.push(
      scroll(
        (progress: number) => {
          track.style.transform = `translateX(${-progress * distance()}px)`;
        },
        { target: gallery, offset: ["start start", "end end"] },
      ),
      () => {
        track.style.transform = "";
      },
    );

    // Tabbing to a card that is off to the side scrolls the page until the card is in view.
    const onFocus = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("li");
      if (!card || !(e.target as HTMLElement).matches(":focus-visible")) return;
      track.parentElement!.scrollLeft = 0;
      const wanted = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
      const progress = Math.min(1, Math.max(0, wanted / distance()));
      const top = gallery.getBoundingClientRect().top + window.scrollY;
      const range = gallery.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + progress * range, behavior: "instant" });
    };
    track.addEventListener("focusin", onFocus);
    cleanups.push(() => track.removeEventListener("focusin", onFocus));
  }
}

/** The marquee leans with scroll speed and springs back. */
function startMarqueeSkew() {
  const el = document.querySelector<HTMLElement>("[data-skew]");
  if (!el) return () => {};
  let last = window.scrollY;
  let skew = 0;
  let frame = 0;

  const tick = () => {
    const speed = window.scrollY - last;
    last = window.scrollY;
    const target = Math.max(-14, Math.min(14, speed * -0.35));
    skew += (target - skew) * 0.14;
    const resting = Math.abs(skew) < 0.05 && speed === 0;
    el.style.transform = resting ? "" : `skewX(${skew}deg)`;
    frame = resting ? 0 : requestAnimationFrame(tick);
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", onScroll);
    cancelAnimationFrame(frame);
    el.style.transform = "";
  };
}

function startPointerEffects() {
  let card: HTMLElement | null = null;
  let magnet: HTMLElement | null = null;

  const resetCard = () => {
    card?.style.setProperty("--rx", "0deg");
    card?.style.setProperty("--ry", "0deg");
  };
  const resetMagnet = () => {
    if (magnet) (magnet.firstElementChild as HTMLElement).style.transform = "";
  };

  const onMove = (e: PointerEvent) => {
    const target = e.target instanceof Element ? e.target : null;

    const nextCard = target?.closest<HTMLElement>("[data-tilt]") ?? null;
    if (nextCard !== card) resetCard();
    card = nextCard;
    if (card) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tilt = Number(card.dataset.tilt);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.setProperty("--rx", `${(0.5 - y) * tilt}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * tilt}deg`);
    }

    const nextMagnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
    if (nextMagnet !== magnet) resetMagnet();
    magnet = nextMagnet;
    if (magnet) {
      const rect = magnet.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * MAGNETIC_PULL;
      const y = (e.clientY - rect.top - rect.height / 2) * MAGNETIC_PULL;
      (magnet.firstElementChild as HTMLElement).style.transform = `translate(${x}px, ${y}px)`;
    }
  };

  const onLeave = () => {
    resetCard();
    resetMagnet();
    card = magnet = null;
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    onLeave();
    document.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
  };
}
