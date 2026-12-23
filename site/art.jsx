import { useId } from "react";
import { Rider, curvePath } from "./motion.jsx";

/* The mark, from the app's own geometry and violet gradient. On violet it sits on a white tile. */
export function Mark({ size = 40 }) {
  const id = useId();
  const p = `url(#${id})`;
  return (
    <svg width={size * 0.66} height={size} viewBox="48 22 160 214" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="50" y1="234" x2="205" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8B5CFF" /><stop offset=".5" stopColor="#6D28FF" /><stop offset="1" stopColor="#5A11E0" />
        </linearGradient>
      </defs>
      <g>
        <rect x="50" y="24" width="40" height="210" rx="20" fill={p} />
        <circle cx="131" cy="105" r="74" fill={p} />
        <circle cx="131" cy="105" r="48" fill="#FFFFFF" />
        <path d="M131 105 L186 66 M131 105 L176 152" stroke={p} strokeWidth="9" />
        <circle cx="131" cy="105" r="32" fill={p} />
        <circle cx="131" cy="105" r="25" fill="#FFC400" />
        <g transform="translate(131 105) scale(.76)" fill="none" stroke="#0F1A16" strokeWidth="5" strokeLinecap="round">
          <path d="M0 -21 L0 21" />
          <path d="M11 -10.5 C11 -16 6 -19 0 -19 C-6.5 -19 -11 -15.5 -11 -10.5 C-11 -5.5 -6.5 -3.5 0 -1.5 C6.5 .5 11 2.5 11 7.5 C11 12.5 6.5 16 0 16 C-6.5 16 -11 13 -11 7.5" />
        </g>
      </g>
    </svg>
  );
}

export function Lockup({ size = 40, reversed = false, className = "" }) {
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: size * 0.26 }}>
      {reversed ? <span className="grid place-items-center rounded-[26%] bg-white" style={{ width: size, height: size }}><Mark size={size * 0.7} /></span> : <Mark size={size} />}
      <span className="figure" style={{ fontSize: size * 0.72, color: reversed ? "#fff" : undefined }}>Planzen</span>
    </span>
  );
}

const ICONS = {
  calendar: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M8.5 3v4M15.5 3v4" /></>,
  home: <path d="M4 11 12 4l8 7v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM9.5 20v-5.5h5V20" />,
  circle: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /></>,
  phone: <><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 17.5h2" /></>,
  key: <><circle cx="15.5" cy="8.5" r="4.5" /><path d="m12.3 11.7-8.3 8.3M7 17l2.5 2.5" /></>,
  plane: <path d="M20.5 3.5c-1-1-2.8-.7-3.8.3L13.5 7 5 5 3.5 6.5l7 3.5-3.5 3.5-2.5-.3L3 14.7l3.5 2.8L9.3 21l1.5-1.5-.3-2.5 3.5-3.5 3.5 7L19 19l-2-8.5 3.2-3.2c1-1 1.3-2.8.3-3.8z" />,
  trend: <path d="m3.5 17 6-6 4 4 7-8M15.5 7h5v5" />,
  people: <><circle cx="9" cy="8.5" r="3.5" /><path d="M3 19.5c.5-3.5 2.8-5.5 6-5.5s5.5 2 6 5.5M15.5 5.3a3.5 3.5 0 0 1 0 6.4M17.5 14.5c2 .8 3.2 2.5 3.5 5" /></>,
  shield: <path d="M12 3.5 5 6v5.5c0 4.3 2.8 7.5 7 9 4.2-1.5 7-4.7 7-9V6z" />,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  eyeoff: <><path d="M9.9 5.7A9.5 9.5 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3 3.7M6.3 7.3A15.5 15.5 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.7-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2" /><path d="m3.5 3.5 17 17" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  down: <path d="m6 9.5 6 6 6-6" />,
};
export function Icon({ name, size = 18, className = "", stroke = 1.9 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">{ICONS[name]}</svg>
  );
}

const TONES = { lilac: "bg-lilac", mint: "bg-mint", sky: "bg-sky", sand: "bg-sand", stone: "bg-stone", peach: "bg-peach", teal: "bg-teal" };
export const Badge = ({ icon, tone }) => (
  <span className={`grid size-[31px] shrink-0 place-items-center rounded-[11px] text-ink ${TONES[tone]}`}><Icon name={icon} size={17} /></span>
);

export const Coin = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="23" fill="#E8A800" /><circle cx="24" cy="24" r="19.5" fill="#FFC400" />
    <g transform="translate(24 24) scale(.56)" fill="none" stroke="#0F1A16" strokeWidth="4.5" strokeLinecap="round">
      <path d="M0 -21 L0 21" />
      <path d="M11 -10.5 C11 -16 6 -19 0 -19 C-6.5 -19 -11 -15.5 -11 -10.5 C-11 -5.5 -6.5 -3.5 0 -1.5 C6.5 .5 11 2.5 11 7.5 C11 12.5 6.5 16 0 16 C-6.5 16 -11 13 -11 7.5" />
    </g>
  </svg>
);

const Sparkle = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11z" fill="currentColor" /></svg>
);

/*
 * The painted ground of a section. Every curve is in percent of the section and
 * keeps its width in pixels, so a ribbon that leaves one section straight down
 * at 62% comes into the next at 62% with no seam, whatever their heights.
 * On a narrow screen the arcs would run through the words, so it draws `small` instead.
 */
export function Scene({ ribbons = [], arcs = [], small = [], coins = [], dots = [], sparkles = [], travel, violet = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        {ribbons.map((r, i) => (
          <path key={i} d={r.d} stroke={violet ? "#FFFFFF" : r.tint ? "#EFE8FF" : "#FFFFFF"} strokeOpacity={violet ? 0.13 : 1}
            vectorEffect="non-scaling-stroke" style={{ strokeWidth: `clamp(${r.min ?? 84}px, ${r.w ?? 12}vw, ${r.max ?? 270}px)` }} />
        ))}
        {[...arcs.map((c) => [c, "max-lg:hidden"]), ...small.map((s) => [s.curve, "lg:hidden"])].map(([c, show], i) => (
          <path key={i} className={show} d={curvePath(c)} stroke={violet ? "#D9C9FF" : "#6D28FF"} strokeOpacity={violet ? 0.8 : 0.5} strokeWidth="2.2"
            strokeDasharray="11 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {dots.map(([x, y, s = 10], i) => <span key={i} className={`absolute rounded-full max-lg:hidden ${violet ? "bg-tint/80" : "bg-dot"}`} style={{ left: `${x}%`, top: `${y}%`, width: s, height: s }} />)}
      {sparkles.map(([x, y, s], i) => <span key={i} className={`absolute max-lg:hidden ${violet ? "text-tint/80" : "text-dot"}`} style={{ left: `${x}%`, top: `${y}%` }}><Sparkle size={s} /></span>)}
      {small.map((c, i) => <Rider key={`s${i}`} curve={c.curve} from={0.2} to={0.9} rest={0.55} travel={travel} className="lg:hidden"><Coin size={c.size} /></Rider>)}
      {coins.map((c, i) => <Rider key={i} curve={c.curve} from={c.from} to={c.to} travel={travel} className={c.className}><Coin size={c.size} /></Rider>)}
    </div>
  );
}

/** Zenni, the face of the chat, as it looks in the app. */
const ZENNI = "data:image/webp;base64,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";
export function Zenni({ size = 30 }) {
  return <img src={ZENNI} width={size} height={size} alt="" className="block shrink-0" />;
}
