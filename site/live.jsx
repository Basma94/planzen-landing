import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Badge, Icon, Scene, Zenni } from "./art.jsx";
import { CALM, Rider, curvePath, useTravel } from "./motion.jsx";
import { Bar, Card, Overline, Paid, Pill, SmallCap, Tile } from "./ui.jsx";

const TABS = ["Dashboard", "Budget", "Shared", "Assets"];
const BILLS = [
  ["installments", "Installments", "$356", "calendar", "lilac"], ["household", "Household", "$300", "home", "mint"],
  ["circle", "Savings Circle", "$166", "circle", "sky"], ["mobile", "Mobile Bill", "$45", "phone", "sand"],
];
const ADVICE = {
  Dashboard: ["$1,134 left for the next 12 days — calmly on pace.", "See daily amount", "$1,134 over 12 days is about $94 a day, planned bills included."],
  Budget: ["After $2,990 in planned bills and goals, you have $160 free — about $13 a day.", "See daily pace", "$160 over 12 days is $13 a day. What you leave today moves on to tomorrow."],
  Shared: ["Rent and household are paid, leaving $600 to settle together this month.", "See who sees what", "Your partner sees the bills and goals you share. Personal accounts stay with you."],
  Assets: ["You own $8,920, and your emergency fund is halfway to its goal.", "See the split", "$3,150 is cash and savings. The other $5,770 is your circle, investments and what friends owe you."],
};

const Row = ({ icon, tone, name, sub, amount }) => (
  <span className="flex min-h-[66px] items-center gap-3.5 px-5 sm:px-6">
    <Badge icon={icon} tone={tone} />
    <span className="flex-1 text-[16px] font-semibold leading-tight">{name}{sub}</span>
    <b className="text-[17px] font-bold">{amount}</b>
  </span>
);
const Rows = ({ children }) => <div className="mt-5 divide-y divide-line border-t border-line">{children}</div>;
const Sub = ({ children }) => <span className="mt-0.5 block text-[13px] font-medium text-ink-2">{children}</span>;
const Due = () => <span className="mt-0.5 flex items-center gap-1.5 text-[13px] font-medium text-ink-2"><i className="size-[7px] rounded-full border-[1.5px] border-ink-3" />Due in 2 days</span>;
const Top = ({ label, value, pill, children }) => (
  <div className="px-5 pt-6 sm:px-6">
    <div className="flex items-center justify-between gap-3"><SmallCap>{label}</SmallCap>{pill}</div>
    <p className="figure mt-2 text-[36px]">{value}</p>{children}
  </div>
);

/* A bill: tap it, or swipe it to the right, to mark it paid or not. */
function Bill({ bill: [, name, amount, icon, tone], paid, toggle }) {
  const dragged = useRef(false);
  return (
    <div className="relative overflow-hidden bg-mint">
      <span className="absolute inset-y-0 left-5 flex items-center gap-2 text-[14px] font-bold text-ink" aria-hidden="true"><Icon name="check" size={17} stroke={2.4} />{paid ? "Mark as due" : "Mark as paid"}</span>
      <m.button type="button" aria-pressed={paid} aria-label={`${name}, ${amount}, ${paid ? "paid" : "due in 2 days"}`} className="relative block w-full bg-card text-left transition-colors hover:bg-[#FAFCFB] focus-visible:-outline-offset-4"
        drag="x" dragDirectionLock dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 0, right: 0.55 }} dragTransition={{ bounceStiffness: 500, bounceDamping: 40 }}
        onPointerDown={() => { dragged.current = false; }} onDragStart={() => { dragged.current = true; }}
        onDragEnd={(e, info) => { if (info.offset.x > 90) toggle(); }}
        onClick={() => { if (!dragged.current) toggle(); dragged.current = false; }}>
        <Row icon={icon} tone={tone} name={name} amount={amount} sub={
          <AnimatePresence mode="wait" initial={false}>
            <m.span key={String(paid)} className="block" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.16, ease: CALM }}>{paid ? <Paid /> : <Due />}</m.span>
          </AnimatePresence>} />
      </m.button>
    </div>
  );
}

function Panel({ tab, paid, toggle }) {
  if (tab === "Dashboard") {
    const due = BILLS.filter(([id]) => !paid[id]);
    return <>
      <Top label="Available this month" value="$1,134" pill={<Pill dot>On pace</Pill>}>
        <Bar value={64} label="64% of the month's money spent" className="mt-4 h-[12px]" />
        <div className="mt-4 grid grid-cols-2 gap-3"><Tile tone="bg-mint" value="$3,150" label="Money in" /><Tile tone="bg-lilac" value="$2,016" label="Spent" /></div>
      </Top>
      <p className="mt-5 px-5 text-[15px] font-bold sm:px-6">Upcoming bills</p>
      <div className="mt-2 divide-y divide-line border-t border-line">
        {due.map(([id, name, amount, icon, tone]) => <Row key={id} icon={icon} tone={tone} name={name} amount={amount} sub={<Due />} />)}
        {!due.length && <p className="px-5 py-5 text-[15px] text-ink-2 sm:px-6">Every bill is paid. Nothing to do.</p>}
      </div>
    </>;
  }
  if (tab === "Budget") return <>
    <div className="px-5 pt-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="text-[16px] text-ink-2"><b className="figure mr-1.5 text-[27px] text-ink">$2,990</b>planned of $3,150</p><Pill>$160 available</Pill>
      </div>
      <Bar value={95} label="95% of the month's money planned" className="mt-4 h-[14px]" />
    </div>
    <Rows>{BILLS.map((b) => <Bill key={b[0]} bill={b} paid={paid[b[0]]} toggle={() => toggle(b[0])} />)}</Rows>
    <p className="mt-auto border-t border-line px-5 py-5 text-center text-[14px] text-ink-2">Tap a bill, or swipe it right, to change it.</p>
  </>;
  if (tab === "Shared") return <>
    <Top label="Shared bills" value="$1,850" pill={<Pill icon="lock" tone="bg-field">Personal stays private</Pill>}>
      <div className="mt-4 grid grid-cols-2 gap-3"><Tile tone="bg-lilac" value="$1,250" label="Paid" /><Tile tone="bg-mint" value="$600" label="Remaining" /></div>
    </Top>
    <Rows>
      <Row icon="key" tone="stone" name="Rent" sub={<Paid />} amount="$950" />
      <Row icon="home" tone="mint" name="Household" sub={<Paid />} amount="$300" />
      <Row icon="plane" tone="sand" name="Travel Fund" sub={<><Sub>$1,500 of $2,000</Sub><Bar value={75} label="75% saved" className="mt-1.5 h-[7px]" /></>} amount="75%" />
    </Rows>
  </>;
  return <>
    <Top label="Total assets" value="$8,920">
      <div className="mt-4 grid grid-cols-2 gap-3"><Tile tone="bg-mint" value="$3,150" label="Cash & savings" /><Tile tone="bg-lilac" value="$5,770" label="Other assets" /></div>
    </Top>
    <Rows>
      <Row icon="circle" tone="sky" name="Savings Circle" amount="$1,800" />
      <Row icon="trend" tone="lilac" name="Investments" amount="$3,520" />
      <Row icon="people" tone="peach" name="Lent to friends" amount="$450" />
      <Row icon="shield" tone="teal" name="Emergency Fund" sub={<Bar value={50} label="50% saved" className="mt-2 h-[7px]" />} amount="50%" />
    </Rows>
  </>;
}

function Advisor({ tab }) {
  const [open, setOpen] = useState(null);
  const [line, action, more] = ADVICE[tab];
  const shown = open === tab;
  return (
    <div className="rounded-[16px_16px_16px_4px] bg-tint px-5 py-5 shadow-card sm:px-6" aria-live="polite">
      <div className="flex items-center gap-2"><Zenni /><p className="text-[15px] font-extrabold text-violet">Zenni</p></div>
      <AnimatePresence mode="wait" initial={false}>
        <m.div key={tab + shown} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: CALM }}>
          <p className="mt-2 text-[16.5px] leading-normal">{shown ? more : line}</p>
          <button type="button" onClick={() => setOpen(shown ? null : tab)} className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded text-[16px] font-bold text-violet">
            {shown ? "Back" : action}{!shown && <Icon name="arrow" size={18} stroke={2.2} />}
          </button>
        </m.div>
      </AnimatePresence>
    </div>
  );
}

const CLUTTER = [[-8, 30], [18, 62], [58, 66], [108, 22]];
const RISE = [[70, 52], [70, 36], [76, 28], [83, 27]];
const RISE_FAR = [[76, 52], [80, 30], [92, 24], [104, 30]];
export function Live() {
  const ref = useRef(null), tagsRef = useRef(null);
  const travel = useTravel(ref), tags = useTravel(tagsRef, ["start end", "center 45%"]);
  const [tab, setTab] = useState("Budget");
  const [paid, setPaid] = useState({ installments: true, household: true, circle: true, mobile: false });
  const list = useRef(null);
  const keys = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (TABS.indexOf(tab) + step + TABS.length) % TABS.length;
    setTab(TABS[next]); list.current.children[next].focus();
  };
  return (
    <section ref={ref} id="live" className="relative">
      <Scene travel={travel}
        ribbons={[{ d: "M60.5 -1 C60.5 9 83 12 83 32 C83 62 40 88 -8 68" }, { d: "M73.5 -1 C73.5 8 112 14 108 24", tint: true }, { d: "M106 48 C86 46 68 64 60 80 C56 88 55 94 55 101", tint: true }]}
        arcs={[RISE, RISE_FAR, [[104, 70], [84, 66], [72, 84], [68, 104]]]}
        dots={[[77, 26, 14], [68, 43, 12], [85, 47, 15], [30, 62, 11], [31, 90, 14], [79, 86, 12]]} small={[{ curve: [[60, 97.5], [78, 99], [90, 95], [99, 91]], size: 36 }]} sparkles={[[12, 24, 28], [92, 88, 26]]}
        coins={[{ curve: RISE, from: 0.2, to: 1, rest: 0.62, size: 42, className: "max-lg:hidden" }, { curve: RISE_FAR, from: 0.1, to: 0.6, rest: 0.34, size: 50, className: "max-lg:hidden" }, { curve: RISE_FAR, from: 0.35, to: 0.95, rest: 0.6, size: 50, className: "max-lg:hidden" }]} />
      <div className="relative mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[940px] text-center">
          <Overline>Try it live</Overline>
          <h2 className="headline mt-4 text-[clamp(34px,8.5vw,56px)]">Clutter in. Calm out.</h2>
          <p className="mx-auto mt-5 max-w-[48em] text-[17px] leading-normal text-ink-2 sm:text-[19px]">Swipe bills to paid, check your pace, or ask Zenni, the built-in advisor — zero spreadsheets.</p>
        </div>

        <div className="mt-8 grid items-center gap-x-10 gap-y-6 lg:mt-12 lg:grid-cols-[1fr_minmax(0,500px)_1fr]">
          <div ref={tagsRef} className="relative h-[92px] lg:h-[260px]" aria-hidden="true">
            <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none"><path d={curvePath(CLUTTER)} stroke="#6D28FF" strokeOpacity=".5" strokeWidth="2.2" strokeDasharray="11 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
            {[["Notes", -0.1, 0.16, "rotate-[5deg]"], ["Sheets", 0.12, 0.47, "rotate-[7deg]"], ["Bills?", 0.34, 0.8, "-rotate-[11deg]"]].map(([word, from, to, turn]) => (
              <Rider key={word} curve={CLUTTER} from={from} to={to} rest={to} travel={tags}><span className={`block rounded-[10px] border-[1.5px] border-[#DDE4E0] bg-[#F7F9F8] px-3.5 py-1.5 text-[15px] font-medium text-ink-2 shadow-card lg:px-4 lg:py-2.5 lg:text-[17px] ${turn}`}>{word}</span></Rider>
            ))}
          </div>

          <div className="min-w-0">
            <div ref={list} role="tablist" aria-label="Live preview" onKeyDown={keys} className="mx-auto grid max-w-[500px] grid-cols-4 rounded-full bg-card p-1.5 shadow-card">
              {TABS.map((t) => (
                <button key={t} type="button" role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls="live-panel" tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)}
                  className={`relative min-h-[44px] rounded-full px-1 text-[13.5px] font-bold transition-colors duration-200 sm:text-[16px] ${tab === t ? "text-white" : "text-ink-2 hover:text-ink"}`}>
                  {tab === t && <m.span layoutId="tab" className="absolute inset-0 rounded-full bg-violet" transition={{ duration: 0.32, ease: CALM }} />}<span className="relative">{t}</span>
                </button>
              ))}
            </div>
            <Card className="mt-5 grid min-h-[452px] overflow-hidden" id="live-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
              <AnimatePresence mode="wait" initial={false}>
                <m.div key={tab} className="flex min-w-0 flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
                  <Panel tab={tab} paid={paid} toggle={(id) => setPaid((p) => ({ ...p, [id]: !p[id] }))} />
                </m.div>
              </AnimatePresence>
            </Card>
          </div>
          <Advisor tab={tab} />
        </div>
      </div>
    </section>
  );
}
