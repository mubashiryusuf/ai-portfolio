import { buildOrb, type Vec3 } from "@/lib/orb";

const { nodes, edges } = buildOrb(2);

// Fixed viewing angle for the still image.
const [ax, ay] = [0.42, 0.6];
const projected = nodes.map(([x, y, z]): Vec3 => {
  const x1 = x * Math.cos(ay) + z * Math.sin(ay);
  const z1 = z * Math.cos(ay) - x * Math.sin(ay);
  const y1 = y * Math.cos(ax) - z1 * Math.sin(ax);
  const z2 = z1 * Math.cos(ax) + y * Math.sin(ax);
  return [Math.round(200 + x1 * 172), Math.round(200 - y1 * 172), z2];
});

const toPath = (list: [number, number][]) =>
  list
    .map(([a, b]) => `M${projected[a][0]} ${projected[a][1]}L${projected[b][0]} ${projected[b][1]}`)
    .join("");

const isFront = ([a, b]: [number, number]) => projected[a][2] + projected[b][2] > 0;
const front = edges.filter(isFront);
const back = edges.filter((e) => !isFront(e));
const signals = front.filter((_, i) => i % 34 === 5);
const dots = projected
  .filter((p) => p[2] > 0)
  .map(([x, y]) => `M${x} ${y}h0`)
  .join("");

/** SVG of the network for phones and low-power devices. CSS turns it slowly unless motion is reduced. */
export function OrbFallback() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="orb-still size-full" fill="none">
      <defs>
        <linearGradient id="orb-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path d={toPath(back)} stroke="url(#orb-line)" strokeWidth=".6" opacity=".22" />
      <path d={toPath(front)} stroke="url(#orb-line)" strokeWidth=".9" opacity=".6" />
      <path d={dots} stroke="#cfe9ff" strokeWidth="3.2" strokeLinecap="round" opacity=".85" />
      <path
        className="orb-signal"
        pathLength={1}
        d={toPath(signals)}
        stroke="#c6f432"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
