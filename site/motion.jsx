import { createContext, useContext, useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";

export const CALM = [0.2, 0.8, 0.3, 1];

/* True when the person asked for less motion. False in the served HTML, so the first render matches it. */
const Still = createContext(false);
export const useStill = () => useContext(Still);
export function StillProvider({ children }) {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setStill(q.matches);
    read();
    q.addEventListener("change", read);
    return () => q.removeEventListener("change", read);
  }, []);
  return <Still.Provider value={still}>{children}</Still.Provider>;
}

/* How far a section has travelled through the screen: 0 as it enters, 1 as it leaves. */
export function useTravel(ref, offset = ["start end", "end start"]) {
  return useScroll({ target: ref, offset }).scrollYProgress;
}

/* A point on a cubic curve. */
const at = (a, b, c, d, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;

/*
 * Something that rides a curve as the page scrolls. The curve is in percent of
 * the box, the same numbers the drawn arc uses, and the ride is a transform.
 */
export function Rider({ curve, from, to, travel, children, className = "", rest }) {
  const ref = useRef(null);
  const [box, setBox] = useState(null);
  const still = useStill();
  useEffect(() => {
    const parent = ref.current.parentElement;
    const watch = new ResizeObserver(() => setBox([parent.clientWidth / 100, parent.clientHeight / 100]));
    watch.observe(parent);
    return () => watch.disconnect();
  }, []);
  const [p0, p1, p2, p3] = curve;
  const home = rest ?? (from + to) / 2;
  const hx = at(p0[0], p1[0], p2[0], p3[0], home), hy = at(p0[1], p1[1], p2[1], p3[1], home);
  const t = useTransform(travel, [0, 1], still ? [home, home] : [from, to], { clamp: true });
  const x = useTransform(t, (v) => (box ? (at(p0[0], p1[0], p2[0], p3[0], v) - hx) * box[0] : 0));
  const y = useTransform(t, (v) => (box ? (at(p0[1], p1[1], p2[1], p3[1], v) - hy) * box[1] : 0));
  return (
    <m.div ref={ref} style={{ left: `${hx}%`, top: `${hy}%`, x, y }} className={`absolute ${className}`}>
      <div className="-translate-x-1/2 -translate-y-1/2">{children}</div>
    </m.div>
  );
}
export const curvePath = ([a, b, c, d]) => `M${a} C${b} ${c} ${d}`;
