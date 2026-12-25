"use client";

import { Copy, Hash, Search } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { palette, sections, ui } from "@/data/ui";
import { OPEN_PALETTE_EVENT } from "@/lib/open-palette";

type Command = {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Return true to keep the palette open. */
  run: () => boolean | Promise<boolean>;
};

export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState("");
  const listId = useId();

  const commands: Command[] = [
    ...sections.map(({ id, label }) => ({
      id,
      label: `${palette.goTo} ${label}`,
      icon: <Hash className="size-4" aria-hidden />,
      run: () => {
        // Close first: closing a dialog restores focus, which would cancel the scroll.
        dialogRef.current?.close();
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
        history.replaceState(null, "", `#${id}`);
        return false;
      },
    })),
    {
      id: "copy-email",
      label: ui.copyEmail,
      icon: <Copy className="size-4" aria-hidden />,
      run: async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setStatus(ui.copied);
        } catch {
          setStatus(profile.email);
        }
        return true;
      },
    },
    {
      id: "linkedin",
      label: palette.openLinkedIn,
      icon: <LinkedInIcon className="size-4" />,
      run: () => {
        window.open(profile.linkedin, "_blank", "noopener,noreferrer");
        return false;
      },
    },
  ];

  const matches = commands.filter((c) =>
    c.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const open = () => {
      if (dialogRef.current?.open) return;
      setQuery("");
      setSelected(0);
      setStatus("");
      dialogRef.current?.showModal();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) dialogRef.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, []);

  useEffect(() => {
    listRef.current?.children[selected]?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const run = async (command: Command | undefined) => {
    if (!command) return;
    const keepOpen = await command.run();
    if (!keepOpen) dialogRef.current?.close();
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (matches.length === 0) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setSelected((s) => (s + step + matches.length) % matches.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      void run(matches[selected]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={palette.title}
      onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      className="sheet glass-solid mx-auto mt-[14vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-card p-0 text-text shadow-[0_30px_120px_-20px_rgba(124,58,237,.55)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search className="size-4 shrink-0 text-muted" aria-hidden />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-label={palette.placeholder}
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={
            matches[selected] ? `${listId}-${matches[selected].id}` : undefined
          }
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          placeholder={palette.placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
            setStatus("");
          }}
          onKeyDown={onInputKeyDown}
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
        />
      </div>
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label={palette.title}
        className="max-h-[50vh] overflow-y-auto p-2"
      >
        {matches.map((command, i) => (
          <li
            key={command.id}
            id={`${listId}-${command.id}`}
            role="option"
            aria-selected={i === selected}
            onPointerMove={() => setSelected(i)}
            onClick={() => void run(command)}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-muted aria-selected:bg-white/8 aria-selected:text-text"
          >
            {command.icon}
            {command.label}
          </li>
        ))}
      </ul>
      <p role="status" className="px-5 text-sm text-accent [&:not(:empty)]:pb-4">
        {status || (matches.length === 0 ? palette.empty : "")}
      </p>
    </dialog>
  );
}
