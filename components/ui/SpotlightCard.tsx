type Props = {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt in degrees. Large cards need less. */
  tilt?: number;
};

/** Glass card with a pointer-following light and slight 3D tilt (desktop only, see motion-effects.ts). */
export function SpotlightCard({ children, className = "", tilt = 4 }: Props) {
  return (
    <div data-tilt={tilt} className={`glass spotlight ${className}`}>
      {children}
    </div>
  );
}
