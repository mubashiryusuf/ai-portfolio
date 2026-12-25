type Props = { children: React.ReactNode; className?: string; delay?: number };

/** Fades and lifts its content the first time it scrolls into view (see motion-effects.ts). */
export function Reveal({ children, className = "", delay = 0 }: Props) {
  return (
    <div data-reveal={delay} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
