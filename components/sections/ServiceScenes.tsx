import type { ServiceIcon } from "@/data/profile";

/**
 * Small looping illustrations for the service cards. Pure SVG and CSS: they only play while
 * the card is on screen (data-play, set in motion-effects.ts) and hold still with reduced motion.
 */
const svg = {
  viewBox: "0 0 400 190",
  "aria-hidden": true,
  fill: "none",
  className: "block w-full",
} as const;

const LINE = "rgba(255,255,255,.22)";
const FILL = "rgba(255,255,255,.07)";
const CYAN = "#22d3ee";
const VIOLET = "#8b5cf6";
const LIME = "#c6f432";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

function WebScene() {
  return (
    <svg {...svg}>
      <rect x="60" y="16" width="280" height="190" rx="12" fill="#0b0d18" stroke={LINE} />
      <path d="M60 42h280" stroke={LINE} />
      <g fill={LINE}>
        <circle cx="76" cy="29" r="3.5" />
        <circle cx="88" cy="29" r="3.5" />
        <circle cx="100" cy="29" r="3.5" />
      </g>
      <rect className="scene-build" x="78" y="58" width="112" height="12" rx="4" fill="#f4f6ff" />
      <rect
        className="scene-build"
        style={delay(0.25)}
        x="78"
        y="78"
        width="84"
        height="7"
        rx="3.5"
        fill={LINE}
      />
      <rect
        className="scene-build"
        style={delay(0.5)}
        x="78"
        y="98"
        width="50"
        height="17"
        rx="8.5"
        fill={LIME}
      />
      <rect
        className="scene-build"
        style={delay(0.75)}
        x="212"
        y="58"
        width="110"
        height="60"
        rx="8"
        fill={VIOLET}
        opacity=".75"
      />
      {[78, 162, 246].map((x, i) => (
        <rect
          key={x}
          className="scene-build"
          style={delay(1 + i * 0.2)}
          x={x}
          y="134"
          width="76"
          height="60"
          rx="8"
          fill={FILL}
          stroke={i === 1 ? CYAN : LINE}
        />
      ))}
      <path className="scene-cursor" d="m0 0 5.2 15 3-6 6-3z" fill="#f4f6ff" stroke="#07080f" />
    </svg>
  );
}

function BackendScene() {
  return (
    <svg {...svg}>
      {[
        "M96 95C140 95 140 45 184 45",
        "M96 95h88",
        "M96 95c44 0 44 50 88 50",
        "M262 45c30 0 26 50 52 50",
        "M262 95h52",
        "M262 145c30 0 26-50 52-50",
      ].map((d, i) => (
        <g key={d} strokeWidth="1.5">
          <path d={d} stroke={LINE} />
          <path
            className="scene-packet"
            style={delay(i * 0.35)}
            pathLength={1}
            d={d}
            stroke={i % 2 ? CYAN : LIME}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      ))}
      <rect x="42" y="68" width="54" height="54" rx="14" fill="#0b0d18" stroke={CYAN} />
      <path
        d="m62 86-8 9 8 9m14-18 8 9-8 9"
        stroke={CYAN}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[30, 80, 130].map((y, i) => (
        <g key={y}>
          <rect x="184" y={y} width="78" height="30" rx="8" fill="#0b0d18" stroke={LINE} />
          <circle
            className="scene-blink"
            style={delay(i * 0.4)}
            cx="198"
            cy={y + 15}
            r="3.5"
            fill={LIME}
          />
          <path
            d={`M212 ${y + 11}h36M212 ${y + 19}h24`}
            stroke={LINE}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
      <g fill="#0b0d18" stroke={VIOLET} strokeWidth="1.5">
        <path d="M314 74v42c0 6 10 10 23 10s23-4 23-10V74" />
        <path d="M314 88c0 6 10 10 23 10s23-4 23-10M314 102c0 6 10 10 23 10s23-4 23-10" />
        <ellipse cx="337" cy="74" rx="23" ry="9" />
      </g>
    </svg>
  );
}

function PhoneFrame({
  x,
  y,
  color,
  offset,
}: {
  x: number;
  y: number;
  color: string;
  offset: number;
}) {
  const clip = `phone-${x}`;
  return (
    <g>
      <clipPath id={clip}>
        <rect x={x + 5} y={y + 5} width="84" height="190" rx="13" />
      </clipPath>
      <rect
        x={x}
        y={y}
        width="94"
        height="200"
        rx="18"
        fill="#0b0d18"
        stroke={color}
        strokeWidth="1.5"
      />
      <g clipPath={`url(#${clip})`}>
        <g className="scene-scroll" style={delay(offset)}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${x + 13} ${y + 26 + i * 44})`}>
              <rect
                width="68"
                height="36"
                rx="8"
                fill={i % 3 === 0 ? color : FILL}
                opacity={i % 3 === 0 ? 0.55 : 1}
              />
              <path
                d="M10 14h32M10 23h20"
                stroke="rgba(255,255,255,.45)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </g>
      <path d={`M${x + 36} ${y + 13}h22`} stroke={LINE} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function MobileScene() {
  return (
    <svg {...svg}>
      <PhoneFrame x={92} y={34} color={VIOLET} offset={0} />
      <PhoneFrame x={214} y={14} color={CYAN} offset={-1.6} />
    </svg>
  );
}

function AgentScene() {
  const tools: [number, number][] = [
    [66, 48],
    [66, 142],
    [200, 24],
    [334, 48],
    [334, 142],
  ];
  return (
    <svg {...svg}>
      {tools.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <path d={`M200 98 ${x} ${y}`} stroke={LINE} strokeWidth="1.5" />
          <path
            className="scene-packet"
            style={delay(i * 0.45)}
            pathLength={1}
            d={`M200 98 ${x} ${y}`}
            stroke={LIME}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      ))}
      {tools.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <circle
            className="scene-ping"
            style={delay(i * 0.45 + 0.7)}
            cx={x}
            cy={y}
            r="17"
            stroke={CYAN}
          />
          <circle
            cx={x}
            cy={y}
            r="17"
            fill="#0b0d18"
            stroke={i % 2 ? VIOLET : CYAN}
            strokeWidth="1.5"
          />
          <circle cx={x} cy={y} r="5" fill={i % 2 ? VIOLET : CYAN} />
        </g>
      ))}
      <circle className="scene-ping" cx="200" cy="98" r="33" stroke={LIME} />
      <circle cx="200" cy="98" r="33" fill="#0b0d18" stroke={LIME} strokeWidth="2" />
      <g stroke={LIME} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="185" y="90" width="30" height="21" rx="6" />
        <path d="M200 90v-7h-6M193 99v3m14-3v3" />
      </g>
    </svg>
  );
}

const scenes: Record<ServiceIcon, () => React.ReactNode> = {
  web: WebScene,
  backend: BackendScene,
  mobile: MobileScene,
  ai: AgentScene,
};

export function ServiceScene({ name }: { name: ServiceIcon }) {
  const Scene = scenes[name];
  return (
    <div data-play-in-view className="scene border-b border-line px-4 pt-6">
      <Scene />
    </div>
  );
}
