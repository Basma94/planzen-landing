import { useEffect, useRef, useState } from "react";
import { m, useInView } from "framer-motion";
import { Badge, Icon, Lockup, Scene } from "./art.jsx";
import { CALM, useStill, useTravel } from "./motion.jsx";
import { Bar, Button, Card, Overline, Paid, Pill, SmallCap, useLinks } from "./ui.jsx";
import { FAQ } from "./content.js";

function FlipCard() {
  const ref = useRef(null), touched = useRef(false), still = useStill();
  const seen = useInView(ref, { once: true, amount: 0.9 });
  const [hidden, setHidden] = useState(false);
  // It turns over once by itself, so the idea is seen. After a tap it is theirs.
  useEffect(() => {
    if (!seen || still) return;
    const t = setTimeout(() => { if (!touched.current) setHidden(true); }, 900);
    return () => clearTimeout(t);
  }, [seen, still]);
  const face = "face flex flex-col items-start rounded-card bg-card p-6 text-left shadow-card";
  return (
    <div ref={ref} className="flip-scene relative -rotate-[3deg]">
      <button type="button" aria-pressed={hidden} aria-label={hidden ? "Available this month, figures hidden, on pace. Show figures" : "Available this month, $1,134, on pace. Hide figures"}
        onClick={() => { touched.current = true; setHidden(!hidden); }} className="block w-full rounded-card">
        <m.span className="grid [transform-style:preserve-3d]" initial={false} animate={{ rotateY: hidden ? 180 : 0 }} transition={{ duration: still ? 0 : 0.8, ease: CALM }}>
          <span className={face}>
            <span className="flex w-full items-center justify-between"><SmallCap>Available this month</SmallCap><Icon name="eye" size={22} className="text-ink-2" /></span>
            <span className="figure mt-5 flex h-[46px] items-center text-[42px]">$1,134</span>
            <span className="mt-1 text-[15px] text-ink-2">12 days left</span>
            <Pill dot className="mt-5">On pace</Pill>
          </span>
          <span className={`${face} [transform:rotateY(180deg)]`}>
            <span className="flex w-full items-center justify-between"><SmallCap>Available this month</SmallCap><Icon name="eyeoff" size={22} className="text-ink-2" /></span>
            <span className="mt-5 flex h-[46px] items-center text-[42px] leading-none tracking-[.12em]">••••</span>
            <span className="mt-1 text-[15px] text-ink-2">Figures hidden</span>
            <Pill dot className="mt-5">On pace</Pill>
          </span>
        </m.span>
      </button>
      <svg className="pointer-events-none absolute -right-3 -top-[46px] h-[calc(100%+92px)] w-[46%]" viewBox="0 0 100 200" preserveAspectRatio="none" fill="none" stroke="#6D28FF" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M12 24 C40 -14 96 20 96 106 C96 176 58 214 22 178" strokeDasharray="10 9" vectorEffect="non-scaling-stroke" />
        <path d="M12 9 L10 26 L30 22" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

const P_ARC = [[69, 38], [69, 22], [74, 12], [80, 9]], P_FAR = [[80, 28], [84, 18], [93, 13], [104, 16]];
export function Privacy() {
  const ref = useRef(null), travel = useTravel(ref);
  return (
    <section ref={ref} id="privacy" className="relative">
      <Scene travel={travel}
        ribbons={[{ d: "M55 -1 C55 18 84 34 106 30", tint: true }, { d: "M-8 54 C20 86 56 84 69 52 C75 36 92 44 108 60" }]}
        arcs={[P_ARC, P_FAR, [[43, 97], [44, 88], [48, 78], [53, 72]], [[67, 97], [68, 86], [73, 78], [80, 72]]]}
        dots={[[63.5, 26, 12], [78, 16, 18], [46, 64, 13], [44.5, 80, 12], [62.8, 83, 12], [64.5, 88, 14]]} sparkles={[[92, 18, 30], [73.5, 90, 28]]}
        coins={[{ curve: P_ARC, from: 0.2, to: 0.9, rest: 0.5, size: 46, className: "max-lg:hidden" }, { curve: P_FAR, from: 0.35, to: 0.85, rest: 0.55, size: 56, className: "max-lg:hidden" }]} />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:py-32">
        <div>
          <Overline>Privacy &amp; partners</Overline>
          <h2 className="headline mt-4 text-[clamp(26px,8.2vw,50px)] lg:whitespace-nowrap lg:text-[clamp(34px,3.1vw,46px)]"><span className="block">Hide figures in one flip.</span> <span className="block">Share only what’s joint.</span></h2>
          <p className="mt-6 max-w-[33em] text-[17px] leading-normal text-ink-2 sm:text-[19px]">Keep personal accounts private while sharing rent, household bills, and joint goals with your partner — no bank credentials ever.</p>
          <div className="mt-8 flex flex-wrap gap-3">{["No bank login", "1 free partner seat"].map((t) => <Pill key={t} dot tone="bg-card shadow-card" className="!px-4 !py-3 !text-[15px]">{t}</Pill>)}</div>
        </div>
        <div className="grid items-center gap-14 sm:grid-cols-2 sm:gap-9">
          <FlipCard />
          <Card id="shared" className="scroll-mt-[100px] p-6 lg:scroll-mt-[230px]">
            <Pill icon="lock" tone="bg-card border-[1.5px] border-[#DDE4E0]" className="!text-[12.5px]">Personal accounts stay private</Pill>
            <p className="mt-5"><SmallCap>Shared bills this month</SmallCap></p>
            <p className="figure mt-1 text-[36px]">$1,850</p>
            <div className="mt-3 divide-y divide-line">
              {[["key", "stone", "Rent", "$950"], ["home", "mint", "Household", "$300"]].map(([icon, tone, name, amount]) => (
                <div key={name} className="flex items-center gap-3 py-3"><Badge icon={icon} tone={tone} /><span className="flex-1 text-[15.5px] font-semibold leading-tight">{name}<Paid /></span><b className="font-bold">{amount}</b></div>
              ))}
              <div className="pt-3"><div className="flex items-center gap-3"><Badge icon="plane" tone="sand" /><span className="flex-1 text-[15.5px] font-semibold leading-tight">Travel Fund<span className="block text-[13px] font-medium text-ink-2">$1,500 of $2,000</span></span><b className="font-bold">75%</b></div>
              <div className="pl-[43px] pt-2"><Bar value={75} label="75% of the travel fund saved" className="h-[8px]" /></div></div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Plan({ name, price, per, note, look, badge }) {
  const { app } = useLinks();
  return (
    <Card className={`flex flex-col p-6 sm:p-9 ${badge ? "ring-2 ring-violet" : ""}`}>
      <div className="flex min-h-[30px] items-center justify-between"><h3 className="text-[20px] font-semibold text-ink-2">{name}</h3>{badge && <Pill>{badge}</Pill>}</div>
      <p className="mt-3 whitespace-nowrap"><b className="figure text-[clamp(44px,12vw,56px)]">{price}</b><b className="ml-2 text-[22px] font-bold sm:text-[24px]">/ {per}</b></p>
      <p className="mb-7 mt-3 text-[14.5px] leading-relaxed text-ink-2">{note}</p>
      <Button look={look} href={app} className="mt-auto w-full">Start 30-day free trial</Button>
    </Card>
  );
}
export function Pricing() {
  return (
    <section id="pricing" className="relative">
      <Scene ribbons={[{ d: "M-6 46 C18 66 46 64 60 47 C72 32 90 38 107 52", w: 9 }]} />
      <div className="relative mx-auto max-w-[1160px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="text-center">
          <Overline>Simple global pricing</Overline>
          <h2 className="headline mt-4 text-[clamp(34px,8.5vw,56px)]">Half the price. Zero ads.</h2>
          <p className="mx-auto mt-5 max-w-[36em] text-[17px] leading-normal text-ink-2 sm:text-[19px]">No bank-data selling, no surprise upsells. Works in any currency.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-10">
          <Plan name="Monthly" price="$7.99" per="month" look="field" note="Full access · 1 free partner seat · Android & web" />
          <Plan name="Annual" price="$59" per="year" badge="Save 38%" note="$4.92/month billed annually · 1 free partner seat · Any currency" />
        </div>
        <p className="mx-auto mt-8 max-w-[36em] text-center leading-relaxed text-[14.5px] text-ink-3">Planzen has one plan, paid monthly or yearly. There is no free plan after the 30 days. Prices in US dollars. Cancel anytime.</p>
      </div>
    </section>
  );
}

export function Questions() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative mx-auto max-w-[800px] px-5 pb-24 pt-6 sm:px-8 lg:pb-32">
      <h2 className="headline text-center text-[clamp(30px,7.5vw,44px)]">Questions people ask.</h2>
      <div className="mt-10 grid gap-3">
        {FAQ.map(([q, a], i) => (
          <div key={q} className="rounded-tile bg-card shadow-card">
            <h3><button type="button" aria-expanded={open === i} aria-controls={`answer-${i}`} onClick={() => setOpen(open === i ? -1 : i)}
              className="flex min-h-[64px] w-full items-center justify-between gap-4 rounded-tile px-5 py-4 text-left text-[17px] font-bold sm:px-6 sm:text-[18px]">{q}
              <Icon name="down" size={20} stroke={2.2} className={`text-violet transition-transform duration-300 ease-calm ${open === i ? "rotate-180" : ""}`} /></button></h3>
            <div id={`answer-${i}`} className={`grid transition-[grid-template-rows,visibility] duration-300 ease-calm ${open === i ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-5 pb-5 text-[16.5px] leading-normal text-ink-2 sm:px-6">{a}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const C_ARC = [[38, 60], [46, 78], [60, 76], [65, 14]];
export function Closing() {
  const { app, download } = useLinks();
  const ref = useRef(null), travel = useTravel(ref, ["start end", "end end"]);
  return (
    <footer ref={ref} className="on-violet relative">
      <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(135deg, #7C46FF 0%, #5A11E0 100%)" }} />
      <Scene violet travel={travel} ribbons={[{ d: "M36 -6 C34 50 16 76 -6 68", w: 8 }, { d: "M66 106 C70 62 86 44 106 54", w: 8 }]}
        small={[{ curve: [[60, 76], [72, 85], [88, 85], [98, 74]], size: 34 }]}
        arcs={[C_ARC]} dots={[[57.5, 30, 10], [43, 44, 9], [87, 34, 8], [88, 60, 16], [77, 76, 9]]} sparkles={[[74, 26, 26], [60, 74, 26]]}
        coins={[{ curve: C_ARC, from: 0.05, to: 0.42, rest: 0.36, size: 54, className: "max-lg:hidden" }, { curve: C_ARC, from: 0.3, to: 0.72, rest: 0.64, size: 44, className: "max-lg:hidden" }, { curve: C_ARC, from: 0.6, to: 0.95, rest: 0.88, size: 40, className: "max-lg:hidden" }]} />
      <svg className="absolute inset-x-0 top-0 block h-[60px] w-full lg:h-[110px]" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H100V3C80 -1 62 11 38 9 22 7.7 10 3 0 7Z" fill="#D7EEE5" /></svg>
      <div className="relative mx-auto max-w-[1100px] px-5 pb-8 pt-28 sm:px-8 lg:pt-44">
        <div className="flex flex-col items-start justify-between gap-9 md:flex-row md:items-center">
          <div><Lockup size={76} reversed /><p className="mt-5 text-[22px] font-bold text-white">Plan Smart. Stay Zen.</p></div>
          <div className="flex flex-col gap-3 max-sm:w-full sm:flex-row md:flex-col lg:flex-row">
            <Button look="lift" href={download} className="!min-h-[62px] !px-8 !text-[18px]">Get it on Google Play</Button>
            <Button look="clear" href={app} className="!min-h-[62px] !px-8 !text-[18px]">Use it on iPhone or web</Button>
          </div>
        </div>
        <nav className="mt-20 flex flex-wrap gap-x-8 gap-y-1 lg:mt-28" aria-label="Footer">
          {[["Daily budget calculator", "https://planzen-app.com/daily-budget-calculator"], ["Budgeting with no bank login", "https://planzen-app.com/budget-app-no-bank-login"], ["Budgeting as a couple", "https://planzen-app.com/budget-app-for-couples"],
            ["Privacy policy", "https://planzen-app.com/privacy"], ["Terms", "https://planzen-app.com/terms"], ["Support", "mailto:support@planzen-app.com"]].map(([t, href]) => (
            <a key={t} href={href} className="inline-flex min-h-[44px] items-center rounded text-[15px] font-semibold text-tint underline-offset-4 hover:underline">{t}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
