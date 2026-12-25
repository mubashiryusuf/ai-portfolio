"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const Icon = status === "copied" ? Check : Copy;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={copy}
        aria-label={ui.copyEmail}
        className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-accent-3"
      >
        <Icon className={`size-4 ${status === "copied" ? "text-accent" : ""}`} aria-hidden />
      </button>
      <span role="status" className="text-sm text-muted">
        {status === "copied" && ui.copied}
        {status === "failed" && ui.copyFailed}
      </span>
    </div>
  );
}
