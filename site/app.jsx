import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { StillProvider } from "./motion.jsx";
import { LinksProvider } from "./ui.jsx";
import { Hero, Nav } from "./hero.jsx";
import { Live } from "./live.jsx";
import { Closing, Pricing, Privacy, Questions } from "./rest.jsx";

export const App = () => (
  <LazyMotion features={domMax} strict><MotionConfig reducedMotion="user"><StillProvider><LinksProvider>
    <Nav />
    <main><Hero /><Live /><Privacy /><Pricing /><Questions /></main>
    <Closing />
  </LinksProvider></StillProvider></MotionConfig></LazyMotion>
);
