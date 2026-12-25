/** Pulls its child slightly toward the pointer (see motion-effects.ts). Used on primary buttons. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  return (
    <span data-magnetic className="inline-block">
      <span className="block transition-transform duration-300 ease-[var(--ease-out)]">
        {children}
      </span>
    </span>
  );
}
