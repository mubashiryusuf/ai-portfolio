import { buildOrb } from "./orb";

/** Point clouds for the hero scene. Every shape has the same number of points so they can morph. */
export const PARTICLES = 3600;
export const ORB_RADIUS = 1.9;

export type ShapeSet = { web: Float32Array; mobile: Float32Array; agents: Float32Array };

type Sampler = { weight: number; sample: () => [number, number, number] };

const jitter = (amount: number) => (Math.random() - 0.5) * amount;

const line = (x1: number, y1: number, x2: number, y2: number, z = 0): Sampler => ({
  weight: Math.hypot(x2 - x1, y2 - y1) * 1.5,
  sample: () => {
    const t = Math.random();
    return [x1 + (x2 - x1) * t + jitter(0.012), y1 + (y2 - y1) * t + jitter(0.012), z];
  },
});

const block = (x: number, y: number, w: number, h: number, z = 0, density = 5): Sampler => ({
  weight: w * h * density,
  sample: () => [x + Math.random() * w, y - Math.random() * h, z + jitter(0.02)],
});

const roundedRect = (w: number, h: number, r: number, z = 0): Sampler => {
  const straight = [w - 2 * r, h - 2 * r];
  const arc = (Math.PI / 2) * r;
  const total = 2 * (straight[0] + straight[1]) + 4 * arc;
  return {
    weight: total * 1.6,
    sample: () => {
      let d = Math.random() * total;
      const j = jitter(0.014);
      const corners: [number, number][] = [
        [w / 2 - r, h / 2 - r],
        [-w / 2 + r, h / 2 - r],
        [-w / 2 + r, -h / 2 + r],
        [w / 2 - r, -h / 2 + r],
      ];
      for (let i = 0; i < 4; i++) {
        const [cx, cy] = corners[i];
        const start = (i * Math.PI) / 2;
        if (d < arc) {
          const a = start + d / r;
          return [cx + Math.cos(a) * (r + j), cy + Math.sin(a) * (r + j), z];
        }
        d -= arc;
        const side = straight[i % 2 === 0 ? 0 : 1];
        if (d < side) {
          const a = start + Math.PI / 2;
          const [nx, ny] = [Math.cos(a), Math.sin(a)];
          // Walk away from the end of this corner, along the edge.
          return [cx + nx * (r + j) - ny * d, cy + ny * (r + j) + nx * d, z];
        }
        d -= side;
      }
      return [w / 2, 0, z];
    },
  };
};

function fill(samplers: Sampler[]) {
  const total = samplers.reduce((sum, s) => sum + s.weight, 0);
  const out = new Float32Array(PARTICLES * 3);
  for (let i = 0; i < PARTICLES; i++) {
    let pick = Math.random() * total;
    const sampler = samplers.find((s) => (pick -= s.weight) <= 0) ?? samplers[0];
    out.set(sampler.sample(), i * 3);
  }
  return out;
}

const browserWindow = () =>
  fill([
    roundedRect(4, 2.8, 0.18),
    roundedRect(4, 2.8, 0.18, -0.28),
    line(-2, 0.98, 2, 0.98),
    block(-1.8, 1.24, 0.1, 0.1, 0, 60),
    block(-1.58, 1.24, 0.1, 0.1, 0, 60),
    block(-1.36, 1.24, 0.1, 0.1, 0, 60),
    // Page: headline, text, button, image, three cards
    block(-1.7, 0.72, 1.45, 0.18, 0.12, 9),
    block(-1.7, 0.44, 1.1, 0.18, 0.12, 9),
    block(-1.7, 0.12, 0.62, 0.2, 0.22, 14),
    block(0.25, 0.72, 1.45, 0.8, 0.2, 5),
    block(-1.7, -0.36, 1, 0.72, 0.12, 4.5),
    block(-0.5, -0.36, 1, 0.72, 0.12, 4.5),
    block(0.7, -0.36, 1, 0.72, 0.12, 4.5),
  ]);

const phone = () => {
  const icons: Sampler[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      icons.push(block(-0.68 + col * 0.5, 0.22 - row * 0.48, 0.34, 0.34, 0.14, 9));
    }
  }
  return fill([
    roundedRect(1.95, 3.9, 0.34, 0.08),
    roundedRect(1.95, 3.9, 0.34, -0.22),
    roundedRect(1.76, 3.7, 0.27, 0.08),
    block(-0.24, 1.72, 0.48, 0.1, 0.1, 40),
    block(-0.68, 1.36, 1.36, 0.84, 0.18, 5),
    ...icons,
    block(-0.68, -1.3, 1.36, 0.28, 0.22, 9),
    line(-0.3, -1.78, 0.3, -1.78, 0.1),
  ]);
};

const network = () => {
  const { nodes, edges } = buildOrb(2);
  const out = new Float32Array(PARTICLES * 3);
  for (let i = 0; i < PARTICLES; i++) {
    // A third of the points gather on the nodes, the rest trace the edges.
    const [a, b] = edges[Math.floor(Math.random() * edges.length)];
    const t = i % 3 === 0 ? 0 : Math.random();
    for (let k = 0; k < 3; k++) {
      const v = nodes[a][k] + (nodes[b][k] - nodes[a][k]) * t;
      out[i * 3 + k] = v * ORB_RADIUS + jitter(i % 3 === 0 ? 0.07 : 0.015);
    }
  }
  return out;
};

export const buildShapes = (): ShapeSet => ({
  web: browserWindow(),
  mobile: phone(),
  agents: network(),
});
