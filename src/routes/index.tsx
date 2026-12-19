import { createFileRoute } from "@tanstack/react-router";
import { BellRing, ClipboardList, History, ScanBarcode, Store, Warehouse } from "lucide-react";

import { Logo } from "@/components/landing/Logo";
import { StockPreview } from "@/components/landing/StockPreview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SignInButtons } from "@/integrations/auth/auth-controls";

const title = "Stock Flow — All your store's inventory on one screen";
const description =
  "Bring stock from every sales channel and warehouse into one place, and cut stockouts and overstock with movement records and reorder alerts.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

const features = [
  {
    icon: Store,
    title: "One count across channels",
    body: "Stop keeping a separate count for every store. When an item sells on one channel, the stock on the others follows.",
  },
  {
    icon: ScanBarcode,
    title: "Barcode receiving and shipping",
    body: "Scan a barcode with your phone camera and the movement is recorded right away. No retyping into a spreadsheet.",
  },
  {
    icon: BellRing,
    title: "Reorder alerts",
    body: "Set a safety level for each item and hear from us before the count drops below it.",
  },
  {
    icon: Warehouse,
    title: "Warehouses and locations",
    body: "Your own warehouse, a fulfilment centre, the shop floor. See which item is where, and how many, down to the location.",
  },
  {
    icon: History,
    title: "Change history",
    body: "Every change records who made it, when and why. When a count doesn't match, you can find the cause straight away.",
  },
  {
    icon: ClipboardList,
    title: "Stock counts",
    body: "Create count lists, share them with your team, and settle the gap between counted and recorded stock in one go.",
  },
];

const steps = [
  {
    no: "01",
    title: "Upload your product list",
    body: "Upload the spreadsheet you already use and your items and current counts are in.",
  },
  {
    no: "02",
    title: "Record what moves",
    body: "Scan or type in the items that arrive and leave.",
  },
  {
    no: "03",
    title: "Get alerts and reorder",
    body: "Get alerted about items running low and reorder the right amount in time.",
  },
];

const faqs = [
  {
    q: "I'm using spreadsheets now. Is it hard to move over?",
    a: "Upload your current spreadsheet and item names, options and counts come across as they are. You don't have to enter anything again.",
  },
  {
    q: "Do I need to buy a barcode scanner?",
    a: "No. Your phone camera reads barcodes. If you already have a scanner, you can connect it and keep using it.",
  },
  {
    q: "Can several staff use it together?",
    a: "Yes. Invite your team, and set which warehouses each person can see and what they can do.",
  },
  {
    q: "Does it work with more than one warehouse?",
    a: "Add as many warehouses and shops as you need, and manage counts per location and transfers between them.",
  },
];

// Google is the only sign-in method, so signing in also creates the account.
const authProps = {
  locale: "en",
  callbackURL: "/dashboard",
  errorCallbackURL: "/auth-error",
  showSignUp: false,
} as const;

function Welcome() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <a href="#top" aria-label="Stock Flow home">
            <Logo />
          </a>
          <nav aria-label="Main menu" className="hidden justify-center gap-8 text-sm md:flex">
            {[
              ["#features", "Features"],
              ["#how", "How it works"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
          <SignInButtons {...authProps} placement="header" />
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="bg-shelf-grid absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-signal" />
                Inventory management for online stores
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-balance sm:text-6xl">
                Scattered stock,
                <br />
                sorted on <span className="text-primary">one screen</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                Bring the counts from every store and warehouse together, and record stock movements
                by barcode. Stock Flow tells you before you run out.
              </p>
              <SignInButtons {...authProps} placement="hero" className="mt-9" />
            </div>

            <div className="mt-16 sm:mt-20">
              <StockPreview />
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-16 border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-widest text-signal-foreground">
                <span className="mr-2 inline-block h-2 w-6 bg-signal align-middle" />
                Features
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Six things that make your stock numbers trustworthy
              </h2>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article key={f.title} className="bg-card p-7">
                  <span className="grid size-10 place-items-center rounded-md bg-accent text-accent-foreground">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-widest text-signal-foreground">
                <span className="mr-2 inline-block h-2 w-6 bg-signal align-middle" />
                How it works
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Three steps and you're running today
              </h2>
            </div>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s) => (
                <li key={s.no} className="border-t-2 border-foreground pt-6">
                  <span className="font-mono text-sm font-bold text-primary">{s.no}</span>
                  <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 border-t border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-signal-foreground">
                <span className="mr-2 inline-block h-2 w-6 bg-signal align-middle" />
                FAQ
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Questions before you start
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Get reorder alerts, not sold-out messages
              </h2>
              <p className="mt-4 text-ink-muted">
                Create an account, upload your product list, and you're ready.
              </p>
            </div>
            <SignInButtons {...authProps} placement="band" />
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <Logo className="text-foreground" />
          <p>© 2026 Stock Flow</p>
        </div>
      </footer>
    </div>
  );
}
