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
