"use client";

import { useSyncExternalStore } from "react";

const buildYear = new Date().getFullYear();
const noopSubscribe = () => () => {};

/** Build year in the static HTML, then the visitor's current year, so it never goes stale. */
export function CurrentYear() {
  return useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}
