export type Vec3 = [number, number, number];

const normalize = ([x, y, z]: Vec3): Vec3 => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
};

/**
 * Unit icosphere as nodes and edges. Shared by the 3D scene and the static SVG
 * fallback so both draw the same network.
 */
export function buildOrb(subdivisions = 2): { nodes: Vec3[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const nodes: Vec3[] = (
    [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ] as Vec3[]
  ).map(normalize);

  let faces: Vec3[] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  for (let i = 0; i < subdivisions; i++) {
    const cache = new Map<string, number>();
    const midpoint = (a: number, b: number) => {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const hit = cache.get(key);
      if (hit !== undefined) return hit;
      const [p, q] = [nodes[a], nodes[b]];
      nodes.push(normalize([p[0] + q[0], p[1] + q[1], p[2] + q[2]]));
      cache.set(key, nodes.length - 1);
      return nodes.length - 1;
    };
    faces = faces.flatMap(([a, b, c]): Vec3[] => {
      const [ab, bc, ca] = [midpoint(a, b), midpoint(b, c), midpoint(c, a)];
      return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]];
    });
  }

  const seen = new Map<string, [number, number]>();
  for (const [a, b, c] of faces) {
    for (const [p, q] of [[a, b], [b, c], [c, a]]) {
      const pair: [number, number] = p < q ? [p, q] : [q, p];
      seen.set(pair.join("-"), pair);
    }
  }
  return { nodes, edges: [...seen.values()] };
}
