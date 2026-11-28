import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import paperAsset from "@/assets/agentic-teller-machines.pdf.asset.json";

/**
 * Loto Punto — marketing landing page (English).
 *
 * Frosted Financial Minimal direction: white canvas, black type,
 * golden yellow accents, glassmorphism surfaces, ambient gradient blobs.
 *
 * The Figma interface is embedded into the marked container below
 * (`#loto-embed`). To embed a prototype, drop a Figma iframe inside the
 * `<div data-figma-embed>` block in <FigmaEmbedSlot />.
 */
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Loto Punto: Secure cardless ATM cash access" },
      { name: "description", content: "Loto Punto is a cardless ATM: withdraw cash with your phone number and a one-time code, settled instantly over FedNow and RTP. No card, no PIN pad, no fraud." },
      { property: "og:title", content: "Loto Punto: Secure cardless ATM cash access" },
      { property: "og:description", content: "Phone number + one-time code + instant payment rails. A cardless ATM that removes skimming risk and card-network fees." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-ink">
      <span className="grid size-9 place-items-center rounded-xl bg-brand/90 font-display text-lg font-bold text-primary-foreground">
        L
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">
        Loto Punto
      </span>
    </a>
  );
}

function Nav() {
  return (
    <nav className="flex items-center justify-between rounded-2xl border border-glass-border bg-glass px-6 py-4 backdrop-blur-xl">
      <Logo />
      <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
        <a href="#problem" className="transition-colors hover:text-ink">The Problem</a>
        <a href="#solution" className="transition-colors hover:text-ink">Solution</a>
        <a href="#demo" className="transition-colors hover:text-ink">Prototype</a>
        <a href="#research" className="transition-colors hover:text-ink">Research</a>
        <a href="#paper" className="transition-colors hover:text-ink">Paper</a>
      </div>
      <a
        href="#demo"
        className="rounded-lg border border-glass-border bg-glass px-4 py-2 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-secondary"
      >
        Request access
      </a>
    </nav>
  );
}

/**
 * Framed embed container. Pass `children` (a Figma iframe, a video player, …)
 * to fill it; without children it renders the marked placeholder slot.
 * `id` keeps each container addressable, `embed` labels what fills it.
 */
function FigmaEmbedSlot({
  aspect = "4/3",
  id = "loto-embed",
  label = "Figma embed",
  embed = "figma",
  children,
}: {
  aspect?: string;
  id?: string;
  label?: string;
  embed?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative min-w-0">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand/12 to-brand/5 blur-2xl" />
      <div className="relative rounded-3xl border border-glass-border bg-glass p-3 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center gap-2 px-2 pb-3">
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="ml-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {label}
          </span>
        </div>
        {/* data-embed marks the container; paste your iframe inside this div */}
        <div
          id={id}
          data-embed={embed}
          data-figma-embed={embed === "figma" ? "" : undefined}
          className={
            children
              ? "w-full overflow-hidden rounded-2xl border border-glass-border bg-secondary/60"
              : "grid w-full place-items-center rounded-2xl border border-dashed border-glass-border bg-secondary/60"
          }
          style={{ aspectRatio: aspect, minHeight: "clamp(360px, 50vw, 560px)" }}
        >
          {children ?? (
            <div className="text-center">
              <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-glass-border bg-secondary font-display text-2xl font-bold text-foreground">
                ▶
              </div>
              <div className="mt-3 text-sm font-medium text-foreground">
                Interface embed point
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Paste your Figma embed code here
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LazyFigma({ src }: { src: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        title="Loto Punto interactive prototype"
        style={{ border: 0, width: "100%", height: "100%" }}
        src={src}
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      className="grid size-full place-items-center text-center"
    >
      <span>
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-glass-border bg-secondary font-display text-2xl font-bold text-foreground">
          ▶
        </span>
        <span className="mt-3 block text-sm font-medium text-foreground">
          Load interactive prototype
        </span>
      </span>
    </button>
  );
}

/**
 * YouTube container: shows the video's own thumbnail until it is clicked,
 * then swaps in the player and starts playback immediately. Nothing is
 * fetched from YouTube until the visitor asks for it.
 */
function LazyYouTube({
  id,
  title,
  poster,
}: {
  id: string;
  title: string;
  poster?: string;
}) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        title={title}
        style={{ border: 0, width: "100%", height: "100%" }}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      aria-label={`Play video: ${title}`}
      className="group relative grid size-full place-items-center overflow-hidden text-center"
    >
      {poster ? (
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover opacity-70 transition duration-300 group-hover:opacity-95"
        />
      ) : null}
      <span
        className="absolute inset-0 bg-gradient-to-t from-media-overlay/85 via-media-overlay/30 to-media-overlay/50"
        aria-hidden="true"
      />
      <span className="relative flex flex-col items-center gap-3 px-6">
        <span className="grid size-16 place-items-center rounded-full border border-media-foreground/25 bg-brand/90 text-primary-foreground shadow-xl shadow-brand/30 transition-transform duration-200 group-hover:scale-105">
          <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 size-6" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="text-sm font-medium text-media-foreground">Play video</span>
      </span>
    </button>
  );
}

function Hero() {
  return (
    <section id="top" className="mt-14 grid items-center gap-10 lg:grid-cols-2">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-medium text-accent backdrop-blur">
          <span className="size-1.5 rounded-full bg-accent" />
          Financial access, reimagined
        </span>
        <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          No card. No PIN pad.
          <br />
          <span className="text-muted-foreground">No fraud</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          Withdraw cash with just your phone number and a one-time password. No
          card network in between.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#demo"
            className="rounded-xl bg-brand px-6 py-3.5 font-medium text-primary-foreground shadow-lg shadow-brand/30 transition-colors hover:bg-brand/90"
          >
            Try the interface
          </a>
          <a
            href="#research"
            className="rounded-xl border border-glass-border bg-glass px-6 py-3.5 font-medium text-ink/80 backdrop-blur transition-colors hover:bg-secondary"
          >
            Read the research
          </a>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:gap-10">
          <div>
            <div className="font-display text-3xl font-bold">83%</div>
            <div className="mt-1 text-sm text-muted-foreground">
              of Americans use cash monthly
            </div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-accent">243K</div>
            <div className="mt-1 text-sm text-muted-foreground">
              debit cards compromised in 2025 (+90%)
            </div>
          </div>
        </div>
      </div>

      {/* EMBED CONTAINER: Figma interface goes here (loads on click for speed) */}
      <FigmaEmbedSlot>
        <LazyFigma src="https://embed.figma.com/proto/iSapCOb1M5uBllNYnZgIRi/BreB?page-id=0%3A1&node-id=2078-1017&p=f&viewport=523%2C341%2C0.07&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2078%3A1017&embed-host=share" />
      </FigmaEmbedSlot>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="mt-24 scroll-mt-24">
      <div className="max-w-xl">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          The problem
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Card-based ATMs are failing the people who need cash most.
        </h2>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Physical cards keep ATMs exposed to skimmers, fake keypad overlays and
          chip-fallback attacks that force terminals back to the easily cloned
          magnetic stripe. A single skimming device can harvest 750 to 1,000
          cards in just three days, roughly $30,000 stolen before anyone
          notices.
        </p>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Meanwhile, U.S. bank branches fell 5.6% between 2019 and 2023, yet
          over 83% of consumers still rely on cash every month. Tapping a phone
          instead of a card doesn&apos;t fix the problem. It only digitizes the
          first touch, leaving the same decades-old process and weaknesses in
          place.
        </p>
      </div>
    </section>
  );
}

function Solution() {
  const features = [
    {
      step: "1",
      title: "Enter your phone number",
      body: "No card and no PIN. Your mobile number identifies your account at the ATM, so there is nothing to skim, clone or forget.",
      tone: "brand",
    },
    {
      step: "2",
      title: "Confirm with a one-time code",
      body: "A single-use code is texted to your phone, already protected by your biometrics or passcode. Enter it at the ATM to authorize.",
      tone: "accent",
    },
    {
      step: "3",
      title: "Instant, direct payment",
      body: "Your bank pays over FedNow and RTP instant rails. No Visa or Mastercard switch, no interchange tolls. Settlement is immediate and the cash is dispensed.",
      tone: "neutral",
    },
  ];

  return (
    <section id="solution" className="mt-20 scroll-mt-24">
      <div className="max-w-xl">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          The solution
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
          How Loto Punto closes the gap
        </h2>
        <p className="mt-3 text-muted-foreground">
          A distributed, cardless workflow across three separate checkpoints: the ATM, your phone and your bank.
        </p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.step}
            className="rounded-2xl border border-glass-border bg-glass p-6 backdrop-blur-xl"
          >
            <div
              className={
                "grid size-11 place-items-center rounded-xl font-display text-xl font-bold " +
                (f.tone === "brand"
                  ? "bg-brand/20 text-accent"
                  : f.tone === "accent"
                    ? "bg-accent/20 text-accent"
                    : "bg-secondary text-ink/80")
              }
            >
              {f.step}
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ResearchBand() {
  return (
    <section id="research" className="mt-16 scroll-mt-24">
      <div className="overflow-hidden rounded-3xl border border-glass-border bg-gradient-to-r from-secondary to-glass p-8 backdrop-blur-xl md:p-10">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              The research question
            </span>
            <p className="mt-4 font-display text-2xl font-medium leading-snug text-ink/90">
              &ldquo;Can a distributed system architecture combining mobile
              devices and instant payment rails mitigate security
              vulnerabilities inherent to physical cards in ATMs?&rdquo;
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Removing the card shifts risk away from hardware and toward
              software, identity and telecom channels. The research names those
              new threats openly: SIM swapping, mobile malware and scams that
              trick people into sharing their one-time code.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-glass-border bg-glass p-4">
              <div className="font-display text-2xl font-bold">0</div>
              <div className="mt-1 text-xs text-muted-foreground">card readers</div>
            </div>
            <div className="rounded-xl border border-glass-border bg-glass p-4">
              <div className="font-display text-2xl font-bold">3</div>
              <div className="mt-1 text-xs text-muted-foreground">separate checkpoints (ATM, phone, bank)</div>
            </div>
            <div className="col-span-2 rounded-xl border border-glass-border bg-glass p-4">
              <div className="font-display text-2xl font-bold text-accent">24/7</div>
              <div className="mt-1 text-xs text-muted-foreground">instant payment settlement</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoSection() {
  return (
    <section id="demo" className="mt-24 scroll-mt-24">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Watch the flow
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
            See a withdrawal, start to finish
          </h2>
          <p className="mt-3 text-muted-foreground">
            Phone number, one-time code, instant payment, cash. Press play and
            the video starts right here. Nothing loads from YouTube until you
            click.
          </p>
        </div>
        <a
          href="https://youtu.be/PQ8DxtPN9ck"
          target="_blank"
          rel="noopener noreferrer"
          className="self-start rounded-xl bg-brand px-6 py-3.5 font-medium text-primary-foreground shadow-lg shadow-brand/30 transition-colors hover:bg-brand/90 md:self-auto"
        >
          Watch on YouTube
        </a>
      </div>
      <div className="mt-8">
        <FigmaEmbedSlot
          aspect="16/10"
          id="loto-video"
          label="Video"
          embed="youtube"
        >
          <LazyYouTube
            id="PQ8DxtPN9ck"
            title="Transaction Flow Loto Punto - U.S. Draft"
            poster="https://i.ytimg.com/vi/PQ8DxtPN9ck/maxresdefault.jpg"
          />
        </FigmaEmbedSlot>
      </div>
    </section>
  );
}

const comparison = [
  ["Identity check", "Plastic card number and a static keypad PIN.", "Phone number and a one-time code sent by text."],
  ["Payment route", "Third-party card switches (Visa, Mastercard).", "Direct instant rails (FedNow / RTP)."],
  ["Payment timing", "Multiple intermediaries, days of delay.", "Immediate 24/7/365 settlement."],
  ["Hardware security", "Exposed to skimmers, fake keypads, chip fallback.", "No card reader and no PIN keypad at all."],
  ["Trust", "One coupled terminal with unencrypted layers.", "Isolated checkpoints: ATM, phone and bank."],
];

function PaperSection() {
  const url = paperAsset.url;
  return (
    <section id="paper" className="mt-24 scroll-mt-24">
      <div className="max-w-2xl">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          The paper
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Agentic Teller Machines: Architecting Secure Cardless Interfaces for
          Inclusive Cash Access
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          The paper proposes a distributed ATM where the phone replaces the card
          and PIN, and real-time account-to-account rails replace card networks.
          This removes physical skimming risk while settling every withdrawal
          instantly.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-glass-border bg-glass backdrop-blur-xl">
        <div className="grid grid-cols-[1fr_1.3fr_1.3fr] gap-4 border-b border-glass-border px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
          <span>Category</span>
          <span>Legacy ATM</span>
          <span className="text-accent">Cardless ATM</span>
        </div>
        {comparison.map(([cat, old, next]) => (
          <div
            key={cat}
            className="grid grid-cols-[1fr_1.3fr_1.3fr] gap-4 border-b border-glass-border/60 px-5 py-4 text-sm last:border-b-0"
          >
            <span className="font-semibold text-ink">{cat}</span>
            <span className="text-muted-foreground">{old}</span>
            <span className="text-ink/85">{next}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={url}
          download="agentic-teller-machines.pdf"
          className="rounded-xl bg-brand px-6 py-3.5 font-medium text-primary-foreground shadow-lg shadow-brand/30 transition-colors hover:bg-brand/90"
        >
          Download PDF
        </a>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-glass-border bg-glass px-6 py-3.5 font-medium text-ink/80 backdrop-blur transition-colors hover:bg-secondary"
        >
          Open in new tab
        </a>
      </div>

      <div className="mt-8">
        <FigmaEmbedSlot aspect="3/4" id="loto-paper" label="Paper (PDF)" embed="pdf">
          <iframe
            title="Agentic Teller Machines paper"
            src={`${url}#view=FitH`}
            loading="lazy"
            style={{ border: 0, width: "100%", height: "100%" }}
          />
        </FigmaEmbedSlot>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 text-sm text-muted-foreground md:flex-row">
      <span>Loto Punto · concept prototype · Secure cardless cash access</span>
      <span>Bringing affordable cash back to banking deserts</span>
    </footer>
  );
}

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-deep font-sans text-ink">
      {/* ambient gradient light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="lp-blob absolute -left-16 -top-24 size-[36rem] rounded-full bg-brand/10 blur-3xl" />
        <div className="lp-blob-rev absolute -right-24 top-1/3 size-[32rem] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[28rem] rounded-full bg-glass blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-10">
        <Nav />
        <Hero />
        <Problem />
        <Solution />
        <DemoSection />
        <ResearchBand />
        <PaperSection />
        <Footer />
      </div>
    </div>
  );
}
