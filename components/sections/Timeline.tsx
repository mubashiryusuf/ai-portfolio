/** Vertical line that fills with light as the list scrolls past (see motion-effects.ts). */
export function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative pl-9 sm:pl-14">
      <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-line">
        <div
          data-scroll-line
          style={{ transform: "scaleY(0)" }}
          className="absolute -left-px h-full w-[3px] origin-top rounded-full bg-gradient-to-b from-accent via-accent-3 to-accent-2 shadow-[0_0_18px_rgba(34,211,238,.6)]"
        />
      </div>
      {children}
    </div>
  );
}
