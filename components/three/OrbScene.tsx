"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { HeroShape } from "@/data/profile";
import { buildShapes, ORB_RADIUS, PARTICLES } from "@/lib/hero-shapes";
import { buildOrb } from "@/lib/orb";

const SHAPES: HeroShape[] = ["web", "mobile", "agents"];
const MORPH_SECONDS = 1.7;
const HOLD_SECONDS = 3.6;
const SIGNALS = 16;
const TRAIL = 16;

const { nodes, edges } = buildOrb(2);
const neighbours = nodes.map((): number[] => []);
for (const [a, b] of edges) {
  neighbours[a].push(b);
  neighbours[b].push(a);
}

const vertexShader = /* glsl */ `
  attribute vec3 aWeb;
  attribute vec3 aMobile;
  attribute vec3 aAgents;
  attribute vec3 aScatter;
  attribute float aSeed;
  uniform vec3 uFrom;
  uniform vec3 uTo;
  uniform float uMorph;
  uniform float uIntro;
  uniform float uBurst;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uPointer;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 pick(vec3 w) { return aWeb * w.x + aMobile * w.y + aAgents * w.z; }

  void main() {
    // Each particle leaves at its own time, so shapes dissolve and reform instead of sliding.
    float t = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uMorph);
    vec3 p = mix(pick(uFrom), pick(uTo), t);
    float travel = sin(3.14159 * t);
    float angle = aSeed * 6.2831 + uTime * 0.6;
    p += vec3(cos(angle), sin(angle * 1.3), sin(angle)) * travel * (0.25 + aSeed * 0.55);

    float arrive = smoothstep(aSeed * 0.4, aSeed * 0.4 + 0.6, uIntro);
    arrive = 1.0 - pow(1.0 - arrive, 3.0);
    p = mix(aScatter, p, arrive);
    p += normalize(aScatter) * uBurst * (1.0 + aSeed * 5.0);
    p += 0.012 * vec3(sin(uTime + aSeed * 40.0), cos(uTime * 1.2 + aSeed * 50.0), 0.0);

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 away = world.xy - uPointer;
    float reach = length(away);
    world.xy += (away / max(reach, 0.001)) * smoothstep(0.95, 0.0, reach) * 0.42;

    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;

    float lime = step(0.93, aSeed);
    float blend = clamp((p.y - p.x) * 0.2 + 0.5, 0.0, 1.0);
    vColor = mix(vec3(0.60, 0.42, 1.0), vec3(0.25, 0.88, 0.98), blend);
    vColor = mix(vColor, vec3(0.776, 0.957, 0.196), lime);
    float depth = smoothstep(-9.2, -4.2, view.z);
    vAlpha = (0.25 + 0.75 * depth) * (1.0 - uBurst * 0.95) * (0.35 + 0.65 * arrive);
    gl_PointSize = uSize * (0.7 + aSeed * 0.5 + lime * 0.7) / -view.z;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.12, d);
    if (a < 0.02) discard;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

function createParticles() {
  const shapes = buildShapes();
  const scatter = new Float32Array(PARTICLES * 3);
  const seed = new Float32Array(PARTICLES);
  const direction = new THREE.Vector3();
  for (let i = 0; i < PARTICLES; i++) {
    direction.randomDirection().multiplyScalar(3 + Math.random() * 4);
    scatter.set([direction.x, direction.y, direction.z * 0.6], i * 3);
    seed[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(shapes.agents, 3));
  geometry.setAttribute("aWeb", new THREE.BufferAttribute(shapes.web, 3));
  geometry.setAttribute("aMobile", new THREE.BufferAttribute(shapes.mobile, 3));
  geometry.setAttribute("aAgents", new THREE.BufferAttribute(shapes.agents, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uFrom: { value: new THREE.Vector3(0, 0, 1) },
      uTo: { value: new THREE.Vector3(0, 0, 1) },
      uMorph: { value: 1 },
      uIntro: { value: 0 },
      uBurst: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 40 },
      uPointer: { value: new THREE.Vector2(99, 99) },
    },
  });
  return { geometry, material };
}

function createNetworkLines() {
  const position: number[] = [];
  for (const edge of edges) {
    for (const index of edge) position.push(...nodes[index].map((v) => v * ORB_RADIUS));
  }
  const lines = new THREE.BufferGeometry();
  lines.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));

  // Each signal is a run of points, bright at the head and black (invisible) at the tail.
  const count = SIGNALS * TRAIL;
  const lime = new THREE.Color("#c6f432");
  const color = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const strength = (1 - (i % TRAIL) / TRAIL) ** 2;
    color.set([lime.r * strength, lime.g * strength, lime.b * strength], i * 3);
  }
  const signals = new THREE.BufferGeometry();
  signals.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  signals.setAttribute("color", new THREE.BufferAttribute(color, 3));
  return { lines, signals };
}

function createDotTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.35, "rgba(255,255,255,.9)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

type Signal = { from: number; to: number; t: number; speed: number };

type NetworkProps = {
  /** Shape requested by hovering a headline word, if any. */
  requested: React.RefObject<HeroShape | null>;
  onShape: (shape: HeroShape) => void;
};

function Particles({ requested, onShape }: NetworkProps) {
  const group = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  const lineRef = useRef<THREE.LineBasicMaterial>(null);
  const signalRef = useRef<THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>>(null);
  const pointer = useRef({ x: 0, y: 0, inside: false });
  const signalState = useRef<Signal[]>([]);
  const state = useRef({
    shape: "agents" as HeroShape,
    morph: 1,
    hold: 0,
    spin: 0.6,
    network: 0,
    time: 0,
  });
  const gl = useThree((s) => s.gl);

  const particles = useMemo(() => createParticles(), []);
  const network = useMemo(() => createNetworkLines(), []);
  const dot = useMemo(() => createDotTexture(), []);

  useEffect(() => {
    signalState.current = Array.from({ length: SIGNALS }, () => {
      const from = Math.floor(Math.random() * nodes.length);
      return { from, to: neighbours[from][0], t: Math.random(), speed: 0.7 + Math.random() * 0.8 };
    });
    const onMove = (e: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      pointer.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
        inside: e.clientY < rect.bottom,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl]);

  useEffect(
    () => () => {
      particles.geometry.dispose();
      particles.material.dispose();
      network.lines.dispose();
      network.signals.dispose();
      dot.dispose();
    },
    [particles, network, dot],
  );

  useFrame(({ viewport, size }, rawDelta) => {
    const points = pointsRef.current;
    if (!group.current || !points || !lineRef.current || !signalRef.current) return;
    const delta = Math.min(rawDelta, 0.05); // no jump after the tab was hidden
    const ease = 1 - Math.exp(-3.2 * delta);
    const s = state.current;
    const u = points.material.uniforms;
    s.time += delta;

    // Intro, then cycle shapes. A hovered headline word takes priority.
    u.uIntro.value = Math.min(1, u.uIntro.value + delta / 2.2);
    if (s.morph < 1) {
      s.morph = Math.min(1, s.morph + delta / MORPH_SECONDS);
    } else if (u.uIntro.value === 1) {
      s.hold += delta;
      const wanted = requested.current;
      const next =
        wanted ??
        (s.hold > HOLD_SECONDS ? SHAPES[(SHAPES.indexOf(s.shape) + 1) % SHAPES.length] : s.shape);
      if (wanted) s.hold = 0;
      if (next !== s.shape) {
        u.uFrom.value.set(...weights(s.shape));
        u.uTo.value.set(...weights(next));
        s.shape = next;
        s.morph = 0;
        s.hold = 0;
        onShape(next);
      }
    }
    u.uMorph.value = s.morph;
    u.uTime.value = s.time;

    const burst = THREE.MathUtils.clamp(window.scrollY / size.height, 0, 1);
    u.uBurst.value += (burst - u.uBurst.value) * (1 - Math.exp(-10 * delta));
    u.uSize.value = size.height * gl.getPixelRatio() * 0.052;

    // Sit in the right half of the hero and stay clear of the headline.
    // The browser window is the widest shape, so it is drawn a little smaller.
    const fit = Math.min(0.98, viewport.width * 0.118) * (s.shape === "web" ? 0.84 : 1);
    const scale = group.current.scale.x + (fit - group.current.scale.x) * ease;
    group.current.scale.setScalar(scale);
    group.current.position.x = viewport.width * 0.245;
    if (pointer.current.inside) {
      u.uPointer.value.set(
        (pointer.current.x * viewport.width) / 2,
        (pointer.current.y * viewport.height) / 2,
      );
    } else {
      u.uPointer.value.set(99, 99);
    }

    // The network spins freely. The window and phone turn to face the visitor.
    const isNetwork = s.shape === "agents";
    if (isNetwork) s.spin += delta * 0.16;
    const facing = Math.round(s.spin / (Math.PI * 2)) * Math.PI * 2 - 0.3;
    const yaw =
      (isNetwork ? s.spin : facing + Math.sin(s.time * 0.6) * 0.14) + pointer.current.x * 0.12;
    group.current.rotation.y += (yaw - group.current.rotation.y) * ease;
    const pitch = (isNetwork ? 0.25 : 0.08) - pointer.current.y * 0.18;
    group.current.rotation.x += (pitch - group.current.rotation.x) * ease;

    // Lines and signals exist only while the particles form the network.
    const settled = isNetwork && s.morph > 0.8 && u.uIntro.value > 0.9 ? 1 : 0;
    s.network += (settled - s.network) * ease;
    const visible = s.network * (1 - Math.min(1, u.uBurst.value * 3));
    lineRef.current.opacity = visible * 0.32;
    signalRef.current.material.opacity = visible;

    const attribute = signalRef.current.geometry.attributes.position;
    signalState.current.forEach((signal, i) => {
      signal.t += delta * signal.speed;
      if (signal.t >= 1) {
        const previous = signal.from;
        signal.from = signal.to;
        const options = neighbours[signal.from].filter((n) => n !== previous);
        signal.to = options[Math.floor(Math.random() * options.length)];
        signal.t = 0;
      }
      const [a, b] = [nodes[signal.from], nodes[signal.to]];
      for (let k = 0; k < TRAIL; k++) {
        const t = Math.max(0, signal.t - k * 0.028);
        attribute.setXYZ(
          i * TRAIL + k,
          (a[0] + (b[0] - a[0]) * t) * ORB_RADIUS,
          (a[1] + (b[1] - a[1]) * t) * ORB_RADIUS,
          (a[2] + (b[2] - a[2]) * t) * ORB_RADIUS,
        );
      }
    });
    attribute.needsUpdate = true;
  });

  return (
    <group ref={group} rotation={[0.25, 0.6, 0]}>
      <points
        ref={pointsRef}
        geometry={particles.geometry}
        material={particles.material}
        frustumCulled={false}
      />
      <lineSegments geometry={network.lines}>
        <lineBasicMaterial
          ref={lineRef}
          color="#7fa8ff"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>
      <points ref={signalRef} geometry={network.signals} frustumCulled={false}>
        <pointsMaterial
          map={dot}
          vertexColors
          size={0.17}
          transparent
          opacity={0}
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

const weights = (shape: HeroShape): [number, number, number] => [
  shape === "web" ? 1 : 0,
  shape === "mobile" ? 1 : 0,
  shape === "agents" ? 1 : 0,
];

type Props = NetworkProps & { active: boolean; onReady: () => void };

export default function OrbScene({ active, onReady, ...rest }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={onReady}
    >
      <Particles {...rest} />
    </Canvas>
  );
}
