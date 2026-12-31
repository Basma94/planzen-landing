import { createContext, useContext, useEffect, useState } from "react";
import { Icon } from "./art.jsx";

/*
 * Where the buttons go: Planzen in the browser, which works on any phone, and
 * the Android app on Google Play. There is no App Store listing yet, so
 * wherever DOWNLOAD is offered, APP is offered beside it.
 */
const APP = "https://planzen-app.com/";
const DOWNLOAD = "https://play.google.com/store/apps/details?id=app.planzen";

/* The name of the link somebody came by goes on with them to the app, so a Reel
   can be told from a carousel. Nothing is kept or sent from here. */
function carry(url, search) {
  const here = new URLSearchParams(search), utm = new URLSearchParams();
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) if (here.get(k)) utm.set(k, here.get(k).slice(0, 100));
  if (!utm.get("utm_source")) utm.set("utm_source", "landing");
  const to = new URL(url);
  if (to.hostname === "play.google.com") to.searchParams.set("referrer", utm.toString());
  else for (const [k, v] of utm) to.searchParams.set(k, v);
  return to.href;
}
const Links = createContext({ app: APP, download: DOWNLOAD });
export const useLinks = () => useContext(Links);
export function LinksProvider({ children }) {
  const [links, setLinks] = useState({ app: APP, download: DOWNLOAD });
  useEffect(() => setLinks({ app: carry(APP, location.search), download: carry(DOWNLOAD, location.search) }), []);
  return <Links.Provider value={links}>{children}</Links.Provider>;
}

const LOOK = {
  violet: "cta-violet shadow-[0_10px_24px_-12px_rgba(90,17,224,.7)] hover:brightness-110",
  white: "bg-card text-ink border-[1.5px] border-line-strong hover:border-ink",
  field: "bg-field text-ink hover:bg-stone",
  clear: "border-[1.5px] border-white text-white hover:bg-white/10",
  lift: "bg-card text-violet shadow-[0_14px_30px_-14px_rgba(15,26,22,.6)] hover:bg-tint",
};
export const Button = ({ look = "violet", size = "lg", className = "", ...rest }) => (
  <a {...rest} className={`inline-flex items-center justify-center rounded-full text-center font-bold transition duration-200 ease-calm active:scale-[.98]
    ${size === "lg" ? "min-h-[54px] px-7 text-[17px]" : "min-h-[44px] px-5 text-[15px]"} ${LOOK[look]} ${className}`} />
);

export const Card = ({ className = "", ...rest }) => <div {...rest} className={`rounded-card bg-card shadow-card ${className}`} />;

/* A small pill. Ink on the tint: green on mint is 4.36:1, under the 4.5:1 that small text needs. */
export const Pill = ({ dot, icon, tone = "bg-mint", className = "", children }) => (
  <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-bold leading-none text-ink ${tone} ${className}`}>
    {dot && <i className="size-[7px] rounded-full bg-gain" />}{icon && <Icon name={icon} size={14} />}{children}
  </span>
);

export const Paid = ({ children = "Paid" }) => (
  <span className="flex items-center gap-1.5 text-[13px] font-semibold text-gain"><i className="size-[7px] rounded-full bg-gain" />{children}</span>
);

export const Bar = ({ value, label, className = "h-[9px]" }) => (
  <span className={`block overflow-hidden rounded-full bg-field ${className}`} role="img" aria-label={label}>
    <i className="block h-full rounded-full bg-violet" style={{ width: `${Math.min(100, value)}%` }} />
  </span>
);

export const Tile = ({ tone, value, label }) => (
  <span className={`block rounded-tile px-4 py-3 ${tone}`}>
    <b className="figure block text-[21px] sm:text-[23px]">{value}</b><span className="text-[13.5px] text-ink-2">{label}</span>
  </span>
);

export const Overline = ({ children, className = "" }) => <p className={`overline-label text-[12px] sm:text-[14px] ${className}`}>{children}</p>;
export const SmallCap = ({ children, className = "" }) => <span className={`overline-label text-[12px] ${className}`}>{children}</span>;
