import { renderToStaticMarkup } from "react-dom/server";
import { Icon, Lockup, Badge } from "./art.jsx";
import { Button, Card } from "./ui.jsx";

/*
 * The pages people find by searching: plain documents, with no script but the
 * calculator's. Each answers one question first and mentions Planzen second.
 * What they say about the app has to match its privacy page and terms.
 */
const links = (slug) => {
  const from = `utm_source=search&utm_campaign=${slug}`;
  return { app: `https://planzen-app.com/?${from}`, play: `https://play.google.com/store/apps/details?id=app.planzen&referrer=${encodeURIComponent(from)}` };
};
const H2 = (p) => <h2 {...p} className="headline mt-14 text-[clamp(25px,6vw,34px)]" />;
const P = (p) => <p {...p} className="mt-4 text-[17px] leading-[1.65] text-ink-2 sm:text-[18px]" />;
const A = (p) => <a {...p} className="font-bold text-violet underline underline-offset-4" />;
const Rows = ({ items }) => (
  <Card className="mt-6 divide-y divide-line px-5 sm:px-7">
    {items.map(([icon, tone, title, text]) => (
      <div key={title} className="flex gap-4 py-5"><Badge icon={icon} tone={tone} />
        <div><h3 className="text-[17px] font-bold leading-snug">{title}</h3><p className="mt-1 text-[16px] leading-relaxed text-ink-2">{text}</p></div></div>
    ))}
  </Card>
);
const Steps = ({ items }) => (
  <ol className="mt-6 grid gap-3">
    {items.map(([title, text], i) => (
      <li key={title} className="flex gap-4 rounded-tile bg-card p-5 shadow-card"><b className="grid size-[31px] shrink-0 place-items-center rounded-full bg-tint text-[15px] font-extrabold text-violet">{i + 1}</b>
        <div><h3 className="text-[17px] font-bold leading-snug">{title}</h3><p className="mt-1 text-[16px] leading-relaxed text-ink-2">{text}</p></div></li>
    ))}
  </ol>
);
const Table = ({ head, rows, caption }) => (
  <Card className="mt-6 overflow-x-auto"><table className="w-full text-left text-[15.5px]">
    <caption className="sr-only">{caption}</caption>
    <thead><tr className="border-b border-line">{head.map((h) => <th key={h} scope="col" className="px-4 py-4 font-bold sm:px-6">{h}</th>)}</tr></thead>
    <tbody className="divide-y divide-line">{rows.map(([h, ...cells]) => <tr key={h}><th scope="row" className="px-4 py-3.5 font-semibold sm:px-6">{h}</th>{cells.map((c, i) => <td key={i} className="px-4 py-3.5 text-ink-2 sm:px-6">{c}</td>)}</tr>)}</tbody>
  </table></Card>
);
const Faq = ({ items }) => (
  <><H2>Common questions</H2><div className="mt-6 grid gap-3">
    {items.map(([q, a]) => (
      <details key={q} className="group rounded-tile bg-card shadow-card">
        <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 rounded-tile px-5 py-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">{q}<Icon name="down" size={20} stroke={2.2} className="text-violet transition-transform group-open:rotate-180" /></summary>
        <p className="px-5 pb-5 text-[16.5px] leading-relaxed text-ink-2">{a}</p>
      </details>
    ))}
  </div></>
);
const Start = ({ to, title, children }) => (
  <Card className="mt-16 p-6 sm:p-9">
    <h2 className="headline text-[clamp(24px,6vw,32px)]">{title}</h2>
    <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{children}</p>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button href={to.app}>Start 30-day free trial</Button><Button look="white" href={to.play}>Get it on Google Play</Button></div>
    <p className="mt-4 text-[14.5px] text-ink-3">No card needed to try it. After 30 days it is $7.99 a month or $59 a year, for you and one partner.</p>
  </Card>
);
const Field = ({ id, label, hint, ...rest }) => (
  <div><label htmlFor={id} className="block text-[16px] font-bold">{label}</label>
    {hint && <p id={`${id}-hint`} className="mt-0.5 text-[14.5px] text-ink-2">{hint}</p>}
    <input id={id} aria-describedby={hint ? `${id}-hint` : undefined} className="mt-2 block h-[52px] w-full min-w-0 rounded-tile border-[1.5px] border-line-strong bg-card px-4 text-[18px] font-semibold text-ink" {...rest} /></div>
);

const GUIDES = [
  {
    slug: "budget-app-no-bank-login",
    title: "Budget App With No Bank Login: How It Works | Planzen",
    description: "You can budget without linking a bank account. See how a manual budget works, what you give up, and how to keep it quick.",
    h1: "A budget app that never asks for your bank login",
    lead: "You don’t need to link a bank account to run a good budget. You need three things: what comes in, what has to go out, and what’s left. Planzen works from those, and has no bank connection at all.",
    body: (to) => (<>
      <H2>Why people skip the bank link</H2>
      <P>Some don’t want another company to see every transaction. Some have a bank that budgeting apps don’t support, or are paid in cash. And some have tried it, and found that a list of past transactions didn’t help them decide what to spend next.</P>
      <H2>How to budget without one</H2>
      <Steps items={[
        ["Write down what comes in", "Your salary and anything else you can count on this month."],
        ["Add the bills that repeat", "Rent, phone, internet, installments. Enter each once, and it comes back every month."],
        ["Give the rest a limit", "Set an amount for food, transport and the other things that change from month to month."],
        ["Log what you spend", "Type “coffee 5”, say it out loud, or bring in a CSV file or a screenshot. Planzen takes it off what’s left."],
      ]} />
      <H2>What you give up, and what you get</H2>
      <P>The trade is real: with no bank link, a payment you forget to log isn’t counted. In return, you notice each amount as you enter it, and you never share your bank password.</P>
      <P>If you use Android, there is a middle way. You can let Planzen read the payment texts your bank sends. The messages are read on your phone and never sent to us; only the amount, date, shop and category are saved. It’s off until you turn it on.</P>
      <H2>Where your figures are kept</H2>
      <Rows items={[
        ["lock", "lilac", "Not linked to your bank", "Planzen never asks for a bank username, password or card number to build your budget."],
        ["shield", "mint", "Saved to your account", "What you enter is stored on Google Cloud in Belgium, and separated from everyone else’s. It isn’t sold or used for advertising."],
        ["eyeoff", "sand", "AI only when you ask it", "If you ask Zenni, the built-in advisor, a bigger question, the budget details it needs go to Google Gemini. Your name and email don’t. You can use everything else without it."],
      ]} />
      <P>The <A href="https://planzen-app.com/privacy">privacy page</A> lists everything that is stored, and who else handles it.</P>
      <Faq items={[
        ["Can I still see my bank balance?", "You can enter your balance yourself and update it whenever you like. Planzen can’t fetch it from your bank."],
        ["Does it work with my bank?", "Yes, because it doesn’t connect to one. You can use it with any bank, with several, or with cash."],
        ["Which currencies can I use?", "US dollars, euros, British pounds, Egyptian pounds, Saudi riyals and UAE dirhams."],
        ["Can I delete everything?", "Yes. Delete your account in Settings and your entries go with it straight away. Backup copies clear within about two weeks."],
      ]} />
      <Start to={to} title="Try a month without the bank link">Add your income and your bills, and see what’s really left.</Start>
    </>),
  },
  {
    slug: "budget-app-for-couples",
    title: "Budget App for Couples With Separate Accounts | Planzen",
    description: "Keep your own accounts and share only the bills you split. What your partner can see, how to divide costs fairly, and how to set it up.",
    h1: "A budget app for couples who keep separate accounts",
    lead: "Sharing a home doesn’t have to mean sharing every coffee. In Planzen you choose what is joint, such as rent, groceries or a travel fund, and the rest stays yours.",
    body: (to) => (<>
      <H2>What your partner can see</H2>
      <P>You decide for each account: share all of it, or only certain budget lines. You also choose whether your partner can make changes or just look.</P>
      <Table caption="What a partner sees when you share a whole account or only chosen lines" head={["", "Whole account", "Chosen lines"]} rows={[
        ["Spending on what you share", "Yes", "Yes"],
        ["Income in that account", "Yes", "No"],
        ["Your other budget lines there", "Yes", "No"],
        ["Goals linked to that account", "Yes", "No"],
        ["Your other accounts", "No", "No"],
        ["Your assets", "No", "No"],
      ]} />
      <H2>Two fair ways to split the bills</H2>
      <P><b className="text-ink">Half each.</b> Simple, and it works well when you earn about the same.</P>
      <P><b className="text-ink">By income.</b> Each of you pays the same share of what you earn. Add your two incomes, then divide the joint bills in the same proportion.</P>
      <Table caption="Splitting 2,000 of joint bills by income" head={["Example", "Earns", "Share", "Pays"]} rows={[["Partner A", "3,000", "60%", "1,200"], ["Partner B", "2,000", "40%", "800"], ["Together", "5,000", "100%", "2,000"]]} />
      <P>Here, half each would cost 1,000 apiece. That’s a third of A’s income, but half of B’s.</P>
      <H2>Setting it up</H2>
      <Steps items={[
        ["Agree what counts as joint", "Start with rent, utilities and groceries. You can add more later."],
        ["Put those bills in one place", "Make an account for joint costs, or choose the lines you want to share from an account you already have."],
        ["Invite your partner", "Enter their email address and choose whether they can edit or only view."],
        ["Mark bills as paid", "You both see what’s been paid and what’s still due, so nobody has to ask."],
      ]} />
      <Faq items={[
        ["Does my partner have to pay too?", "No. One plan covers you and one partner."],
        ["Can my partner see my salary?", "Only if you share the whole account it’s paid into. If you share chosen lines, your income isn’t shown."],
        ["Can we save for something together?", "Yes. Link a goal to an account you share in full, and you both see its progress."],
        ["Can I stop sharing?", "Yes, at any time. Your partner can leave at any time too."],
      ]} />
      <Start to={to} title="Share the rent, not everything">Set up your joint bills and invite your partner at no extra cost.</Start>
    </>),
  },
  {
    slug: "daily-budget-calculator",
    title: "How Much Can I Spend Per Day Until Payday? Free Calculator",
    description: "Free calculator: enter what you have, the bills still due and your payday to see how much you can spend each day. No sign-up.",
    h1: "How much can I spend per day until payday?",
    lead: "Take the money you have now, subtract the bills due before payday and anything you want to keep, then divide by the days left.",
    calculator: true,
    body: (to) => (<>
      <Card className="mt-8 p-5 sm:p-8">
        <form id="calc" className="grid gap-5 sm:grid-cols-2" noValidate>
          <Field id="have" label="Money you have now" inputMode="decimal" autoComplete="off" placeholder="900" />
          <Field id="payday" label="Next payday" type="date" />
          <Field id="bills" label="Bills due before then" inputMode="decimal" autoComplete="off" placeholder="350" />
          <Field id="keep" label="Savings and a cushion" inputMode="decimal" autoComplete="off" placeholder="150" />
        </form>
        <div id="result" role="status" className="mt-6 rounded-tile bg-mint px-5 py-5">
          <p id="r-label" className="text-[15px] font-semibold text-ink-2">You can spend about</p>
          <p id="r-figure" className="figure mt-1 text-[clamp(34px,10vw,46px)]">25 a day</p>
          <p id="r-note" className="mt-1 text-[15.5px] text-ink-2">Example: 400 left over 16 days. Enter your own figures above.</p>
        </div>
        <p className="mt-4 text-[14.5px] text-ink-3">Works in any currency. Your figures stay in this page and aren’t sent anywhere.</p>
      </Card>
      <H2>How it’s worked out</H2>
      <P>(Money now − bills due − money to keep) ÷ days until payday = what you can spend each day.</P>
      <P>Say you have 900. Bills of 350 are still due, and you want to keep 150 aside. That leaves 400. With 16 days to payday, it’s 25 a day.</P>
      <P>Today counts as a day. Payday doesn’t, because by then you’ve been paid.</P>
      <H2>Three things that throw it off</H2>
      <Rows items={[
        ["calendar", "lilac", "Bills that haven’t left yet", "A balance looks healthy the day before rent. Subtract everything due before payday, even if it’s two weeks away."],
        ["home", "sand", "The weekly shop", "One big shop can use up several days at once. That’s fine: work the figure out again afterwards."],
        ["circle", "mint", "No cushion", "Keep a little back, so a small surprise doesn’t undo the plan."],
      ]} />
      <H2>If the number is too low</H2>
      <P>Check whether any bill can move to after payday: many companies will change a due date if you ask. Then look at subscriptions that renew before payday. If there isn’t enough for the essentials, contact the company you owe before the due date, or a free debt advice service where you live.</P>
      <Faq items={[
        ["Should I include savings?", "Yes, if you plan to save this month. Put the amount under “Savings and a cushion” so it’s set aside first."],
        ["What if I spend more one day?", "Work it out again with the money you have left. The new figure spreads the difference over the remaining days."],
        ["What if I’m paid every week?", "Use your next payday, and only count the bills due before it."],
      ]} />
      <Start to={to} title="Have this worked out for you">Planzen keeps track of your bills and spending, and shows what you have left for each day of the month.</Start>
    </>),
  },
];

/* The calculator. Commas and spaces are fine; anything that is not a number is said, not guessed. */
function calculator() {
  const el = (id) => document.getElementById(id), DAY = 864e5;
  const today = new Date(), utc = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const read = (id) => {
    let t = el(id).value.replace(/[^\d.,-]/g, "");
    if (!el(id).value.trim()) return 0;
    // The last comma or point is the decimal one only when one or two digits follow it.
    t = t.replace(/[.,](?=.*[.,])/g, "").replace(/[.,](?=\d{3}$)/, "").replace(",", ".");
    return t && Number(t) >= 0 ? Number(t) : NaN;
  };
  const show = (label, figure, note, bad) => {
    el("r-label").textContent = label; el("r-figure").textContent = figure; el("r-note").textContent = note;
    el("result").classList.toggle("bg-mint", !bad); el("result").classList.toggle("bg-peach", !!bad);
  };
  const nice = (n) => n.toLocaleString(undefined, n % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {});
  el("payday").min = iso(new Date(today.getTime() + DAY));
  const work = () => {
    if (!el("have").value.trim() || !el("payday").value) return show("You can spend about", "25 a day", "Example: 400 left over 16 days. Enter what you have and your payday.");
    const [have, bills, keep] = ["have", "bills", "keep"].map(read);
    if ([have, bills, keep].some(Number.isNaN)) return show("Check the amounts", "Something’s off", "Each amount has to be a number, zero or more.", true);
    const [y, m, d] = el("payday").value.split("-").map(Number), days = Math.round((Date.UTC(y, m - 1, d) - utc(today)) / DAY);
    if (!(days >= 1)) return show("Check the date", "Pick a later date", "Your next payday has to be after today.", true);
    const left = have - bills - keep;
    if (left < 0) return show("You’re short by", nice(-left), "Your bills and savings come to more than you have before payday.", true);
    const each = Math.floor((left / days) * 100) / 100;
    show("You can spend about", `${nice(each >= 100 ? Math.floor(each) : each)} a day`, `${nice(left)} left over ${days} ${days === 1 ? "day" : "days"}, starting today.`);
  };
  el("calc").addEventListener("input", work);
  el("calc").addEventListener("submit", (e) => e.preventDefault());
  work();
}

const Page = ({ g }) => {
  const to = links(g.slug);
  return (<>
    <header className="mx-auto flex h-[72px] max-w-[1000px] items-center justify-between gap-4 px-5 sm:px-8">
      <a href="https://planzen-app.com/landing" aria-label="Planzen" className="rounded-lg"><Lockup size={38} /></a><Button size="sm" href={to.app}>Start free trial</Button>
    </header>
    <main className="mx-auto max-w-[760px] px-5 pb-24 pt-8 sm:px-8 sm:pt-14">
      <h1 className="headline text-[clamp(32px,8.5vw,52px)]">{g.h1}</h1>
      <p className="mt-5 text-[18px] leading-[1.6] text-ink-2 sm:text-[20px]">{g.lead}</p>
      {g.body(to)}
      <nav className="mt-16" aria-label="More from Planzen"><h2 className="text-[18px] font-bold">More from Planzen</h2>
        <ul className="mt-2">{GUIDES.filter((x) => x !== g).map((x) => <li key={x.slug}><a href={`https://planzen-app.com/${x.slug}`} className="inline-flex min-h-[44px] items-center font-bold text-violet underline underline-offset-4">{x.h1}</a></li>)}</ul></nav>
    </main>
    <footer className="border-t border-line-strong/30"><div className="mx-auto max-w-[760px] px-5 py-8 text-[14.5px] text-ink-2 sm:px-8">
      <p>Planzen is made by Mingloo Marketing Ltd, London. It helps you plan; it isn’t a bank and doesn’t give financial advice.</p>
      <p className="mt-1 flex flex-wrap gap-x-6">{[["Privacy policy", "https://planzen-app.com/privacy"], ["Terms", "https://planzen-app.com/terms"], ["Support", "mailto:support@planzen-app.com"]].map(([t, href]) => <a key={t} href={href} className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">{t}</a>)}</p>
    </div></footer>
  </>);
};

export const guides = () => GUIDES.map((g) => ({ slug: g.slug, title: g.title, description: g.description, html: renderToStaticMarkup(<Page g={g} />), script: g.calculator ? `(${calculator})();` : "" }));
