import { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { Badge, Lockup, Scene, Zenni } from "./art.jsx";
import { useStill, useTravel } from "./motion.jsx";
import { Bar, Button, Card, Overline, Paid, Pill, SmallCap, Tile, useLinks } from "./ui.jsx";

const ANCHORS = [["Features", "#live"], ["Shared plan", "#shared"], ["Pricing", "#pricing"], ["Privacy", "#privacy"]];

export function Nav() {
  const { app } = useLinks();
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const read = () => setStuck(scrollY > 8);
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, []);
  return (
    <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${stuck ? "bg-ground/90 shadow-[0_1px_0_rgba(15,26,22,.07)] backdrop-blur-md" : ""}`}>
      <nav className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8" aria-label="Main">
        <a href="#top" aria-label="Planzen, top of the page" className="rounded-lg"><Lockup size={38} /></a>
        <div className="hidden items-center gap-9 md:flex">
          {ANCHORS.map(([label, href]) => <a key={href} href={href} className="rounded py-2 text-[16px] font-semibold text-ink-2 transition-colors hover:text-ink">{label}</a>)}
        </div>
        <Button size="sm" href={app}>Start free trial</Button>
      </nav>
    </header>
  );
}

const COIN_ARC = [[84, 50], [95, 58], [95, 80], [80, 86]];
export function Hero() {
  const { app } = useLinks();
  const ref = useRef(null), still = useStill();
  const travel = useTravel(ref, ["start start", "end start"]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const move = (px) => (still ? [0, 0] : [0, px]);
  const main = useTransform(scrollYProgress, [0, 1], move(-40));
  const bubble = useTransform(scrollYProgress, [0, 1], move(-120));
  const bill = useTransform(scrollYProgress, [0, 1], move(18));
  const tilt = useTransform(scrollYProgress, [0, 1], move(5));
  return (
    <section ref={ref} id="top" className="relative -mt-[72px] pt-[72px]">
      <Scene travel={travel}
        ribbons={[{ d: "M73 -4 C87 28 79 54 67 72 C60.5 82 60.5 92 60.5 101" }, { d: "M105 42 C88 40 76 60 73 76 C71.5 86 73.5 94 73.5 101", tint: true }]}
        arcs={[[[66, 40], [67, 24], [80, 24], [83, 40]], [[69, 40], [70, 28], [78, 28], [81, 40]], COIN_ARC, [[82, 53], [92, 62], [91, 78], [74, 80]]]}
        dots={[[69, 23, 12], [91, 41, 18], [90, 47, 11], [55.5, 65, 11], [87.5, 86, 18], [84.5, 91, 10]]}
        small={[{ curve: [[66, 97.5], [82, 98.5], [95, 95], [97, 87]], size: 36 }]}
        sparkles={[[64.5, 29, 32], [53.5, 69, 32]]}
        coins={[{ curve: COIN_ARC, from: 0.42, to: 0.9, rest: 0.52, size: 44, className: "max-lg:hidden" }, { curve: COIN_ARC, from: 0.76, to: 1, rest: 0.8, size: 52, className: "max-lg:hidden" }]} />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:min-h-[min(calc(100svh-72px),860px)] lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:py-16">
        <div>
          <Overline>Personal budgeting · Any currency</Overline>
          <h1 className="headline mt-5 text-[clamp(27px,8.7vw,60px)] lg:whitespace-nowrap lg:text-[clamp(44px,4.15vw,58px)]"><span className="block">Plan your money.</span> <span className="block">Before you spend it.</span></h1>
          <p className="mt-6 max-w-[31em] text-[18px] leading-normal text-ink-2 sm:text-[20px]">Your whole month on one calm screen — no bank login required, works on Android and the web.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href={app}>Start 30-day free trial</Button>
            <Button look="white" href="#live">Try live demo</Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[470px] pb-[76px] pt-[112px] [perspective:1200px]">
          <m.div style={{ y: bubble }} className="absolute right-0 top-0 z-10 w-[min(82%,300px)] rounded-[16px_16px_16px_4px] bg-tint px-5 py-4 shadow-card lg:-right-6">
            <div className="flex items-center gap-2"><Zenni /><p className="text-[15px] font-extrabold text-violet">Zenni</p></div>
            <p className="mt-1 text-[16px] leading-snug">$1,134 left for the next 12 days — calmly on pace.</p>
          </m.div>
          <m.div style={{ y: main, rotateX: tilt }}>
            <Card className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3"><SmallCap>Available this month</SmallCap><Pill dot>On pace</Pill></div>
              <p className="figure mt-3 text-[42px] sm:text-[46px]">$1,134</p>
              <p className="mt-1 text-[15px] text-ink-2">64% spent, 12 days left</p>
              <Bar value={64} label="64% of the month's money spent" className="mt-4 h-[14px]" />
              <div className="mt-5 grid grid-cols-2 gap-3"><Tile tone="bg-mint" value="$3,150" label="Money in" /><Tile tone="bg-lilac" value="$2,016" label="Spent" /></div>
            </Card>
          </m.div>
          <m.div style={{ y: bill }} className="absolute bottom-0 left-0 w-[min(86%,350px)] lg:-left-14">
            <Card className="flex items-center gap-3.5 px-4 py-3.5">
              <Badge icon="calendar" tone="lilac" />
              <span className="flex-1 text-[16px] font-semibold leading-tight">Installments<Paid /></span>
              <b className="text-[19px] font-bold">$356</b>
            </Card>
          </m.div>
        </div>
      </div>
    </section>
  );
}
