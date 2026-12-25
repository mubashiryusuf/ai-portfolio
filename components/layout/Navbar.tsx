"use client";

import {
  BriefcaseBusiness,
  CodeXml,
  LayoutGrid,
  Mail,
  Menu,
  Search,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { navSections, sections, ui, type SectionId } from "@/data/ui";
import { openPalette } from "@/lib/open-palette";

const navIcons: Partial<Record<SectionId, LucideIcon>> = {
  about: UserRound,
  work: LayoutGrid,
  experience: BriefcaseBusiness,
  skills: CodeXml,
  contact: Mail,
};

function Logo({ className }: { className: string }) {
  return (
    <a
      href="#top"
      className={`grid place-items-center rounded-full font-display text-lg font-bold tracking-tight ${className}`}
    >
      <span>
        {profile.initials}
        <span className="text-accent" aria-hidden="true">
          .
        </span>
        <span className="sr-only">, {ui.homeLabel}</span>
      </span>
    </a>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? null : current));
        }
      },
      // A thin band just above the middle of the screen, so one section matches at a time.
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => desktop.matches && menuRef.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const iconButton =
    "grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-white/8 hover:text-text";

  const activeIndex = navSections.findIndex(({ id }) => id === active);

  return (
    <header>
      {/* Phones and tablets: bar along the top */}
      <div className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 lg:hidden">
        <div className="crystal flex items-center justify-between gap-2 rounded-full py-1.5 pl-2 pr-1.5">
          <Logo className="h-11 px-4" />
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openPalette}
              aria-label={ui.openPalette}
              className={iconButton}
            >
              <Search className="size-[1.15rem]" aria-hidden />
            </button>
            <a href="#contact" className="btn btn-crystal min-h-11 px-5 text-sm">
              <span>{ui.hireMe}</span>
            </a>
            <button
              type="button"
              aria-label={ui.openMenu}
              aria-haspopup="dialog"
              onClick={() => menuRef.current?.showModal()}
              className={iconButton}
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: iOS-style crystal bar on the left */}
      <div className="crystal-rail fixed left-4 top-1/2 z-40 hidden w-[5.5rem] -translate-y-1/2 flex-col items-center gap-1 rounded-full px-1.5 py-3 lg:flex">
        <Logo className="h-12 w-full" />
        <nav aria-label={ui.mainNav} className="w-full">
          <ul className="relative">
            <li
              role="presentation"
              aria-hidden="true"
              className="crystal-lens absolute inset-x-0 top-0 h-[3.75rem] rounded-full"
              style={{
                transform: `translateY(${Math.max(activeIndex, 0) * 100}%)`,
                opacity: activeIndex < 0 ? 0 : 1,
              }}
            />
            {navSections.map(({ id, label }) => {
              const Icon = navIcons[id];
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="group relative flex h-[3.75rem] flex-col items-center justify-center gap-1 rounded-full text-[0.6875rem] font-medium leading-none text-[#d5d9ea] transition-colors hover:text-text aria-[current]:text-white"
                  >
                    {Icon && (
                      <Icon
                        className="size-[1.35rem] transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:scale-110 group-aria-[current]:text-accent"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    )}
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <button
          type="button"
          onClick={openPalette}
          aria-label={ui.openPalette}
          className="grid size-12 place-items-center rounded-full text-[#d5d9ea] transition-colors hover:bg-white/8 hover:text-text"
        >
          <Search className="size-[1.2rem]" aria-hidden />
        </button>
      </div>
      <a
        href="#contact"
        className="crystal btn btn-crystal fixed right-6 top-5 z-40 hidden min-h-12 px-6 text-sm lg:inline-flex"
      >
        <span>{ui.hireMe}</span>
      </a>

      <dialog
        ref={menuRef}
        aria-label={ui.mobileNav}
        className="sheet m-0 h-dvh max-h-none w-screen max-w-none bg-bg text-text"
      >
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <button
            type="button"
            aria-label={ui.closeMenu}
            onClick={() => menuRef.current?.close()}
            className={`${iconButton} self-end border border-line`}
          >
            <X className="size-5" aria-hidden />
          </button>
          <nav aria-label={ui.mobileNav} className="my-auto py-6">
            <ul>
              {navSections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => menuRef.current?.close()}
                    aria-current={active === id ? "location" : undefined}
                    className="block py-3 font-display text-4xl font-semibold tracking-tight aria-[current]:text-accent"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#contact" onClick={() => menuRef.current?.close()} className="btn btn-primary">
            {ui.hireMe}
          </a>
        </div>
      </dialog>
    </header>
  );
}
