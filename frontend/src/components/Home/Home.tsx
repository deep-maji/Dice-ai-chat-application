import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const features = [
  {
    icon: BrainCircuit,
    title: "Work through ideas",
    description:
      "Turn a half-formed thought into a clear plan, one useful question at a time.",
  },
  {
    icon: WandSparkles,
    title: "Make something better",
    description:
      "Draft, refine, summarize, or explore a fresh angle without losing your flow.",
  },
  {
    icon: MessageSquareText,
    title: "Pick up where you left off",
    description:
      "Keep your conversations organized and return to them whenever inspiration strikes.",
  },
];

export default function Home() {
  const { auth } = useAuth();
  
  const appName = import.meta.env.VITE_APP_NAME || "Dice";

  return (
    <main className="relative isolate overflow-hidden bg-surface text-on-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--color-outline-variant) 22%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-outline-variant) 22%, transparent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-40 -z-10 size-[34rem] rounded-full bg-primary/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-44 -z-10 size-[34rem] rounded-full bg-tertiary/10 blur-[110px]"
      />

      <section className="mx-auto grid min-h-[min(760px,calc(100svh-8rem))] max-w-7xl items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-outline-variant/50 bg-surface-container-low/80 px-3.5 py-2 text-sm text-on-surface-variant shadow-sm backdrop-blur">
            {/* <Sparkles className="size-4 text-tertiary" aria-hidden="true" /> */}
            <div className="h-2 w-2 bg-purple-800 rounded-full"></div>
            <span>A little more room to think</span>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Big ideas start with{" "}
            <span className="bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">
              one good question.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-on-surface-variant sm:text-xl">
            Meet your thoughtful AI sidekick. Explore ideas, untangle tricky
            problems, and get from “what if?” to “what’s next?”
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/c"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-on-primary shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {auth?.accessToken ? "Open your workspace" : "Start a conversation"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to={auth?.accessToken ? "#features" : "/signup"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-outline-variant/60 bg-surface-container-low/70 px-5 text-sm font-semibold transition hover:border-primary/50 hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {auth?.accessToken ? "Explore the possibilities" : "Create your account"}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-on-surface-variant">
            <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
            <span>Your conversations, ready when you are.</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-tertiary/20 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-outline-variant/50 bg-surface-container-low/90 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4">
              <div className="flex items-center gap-3">
                {/* Todo: Dice Logo */}
                {/* <div className="grid size-9 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Sparkles className="size-4" aria-hidden="true" />
                </div> */}
                <div>
                  <p className="text-sm font-semibold">{appName}</p>
                  <p className="text-xs text-on-surface-variant">A fresh conversation</p>
                </div>
              </div>
              <span className="rounded-full border border-outline-variant/50 px-2.5 py-1 text-[11px] text-on-surface-variant">
                AI assistant
              </span>
            </div>

            <div className="space-y-5 py-6">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm leading-6 text-on-primary shadow-md shadow-primary/10">
                I have a big project and don&apos;t know where to start. Can
                you help me break it down?
              </div>
              <div className="flex max-w-[93%] gap-3">
                {/* <div className="mt-1 grid size-8 shrink-0 place-items-center rounded-xl bg-tertiary/15 text-tertiary">
                  <Sparkles className="size-4" aria-hidden="true" />
                </div> */}
                <div className="rounded-2xl rounded-tl-md border border-outline-variant/40 bg-surface-container-high/70 px-4 py-3 text-sm leading-6 text-on-surface-variant">
                  <p className="mb-2 font-medium text-on-surface">
                    Absolutely. Let&apos;s make it feel manageable.
                  </p>
                  Start with the outcome you want. Then we can map the key
                  milestones, identify a small first step, and build momentum
                  from there.
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-lg border border-outline-variant/40 bg-surface-container-low px-2.5 py-1 text-xs">
                      Define the goal
                    </span>
                    <span className="rounded-lg border border-outline-variant/40 bg-surface-container-low px-2.5 py-1 text-xs">
                      Find a first step
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant/50 bg-surface px-4 py-3 text-sm text-on-surface-variant">
              <span>Ask anything, then follow your curiosity...</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-on-primary">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </div>
            <p className="pt-3 text-center text-[11px] text-on-surface-variant/80">
              A helpful starting point for whatever you&apos;re working on.
            </p>
          </div>

          <div className="absolute -bottom-5 -left-5 hidden items-center gap-2 rounded-2xl border border-outline-variant/50 bg-surface-container-low px-4 py-3 text-sm shadow-lg sm:flex">
            <span className="grid size-8 place-items-center rounded-xl bg-tertiary/15 text-tertiary">
              <BrainCircuit className="size-4" aria-hidden="true" />
            </span>
            <span className="font-medium">Ideas into action</span>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="border-t border-outline-variant/35 bg-surface-container-low/45"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-tertiary">
              Your next thought, made easier
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A useful partner for the work in front of you.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="group rounded-2xl border border-outline-variant/40 bg-surface/75 p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <div
                  className={`mb-5 grid size-11 place-items-center rounded-2xl ${
                    index === 1
                      ? "bg-tertiary/15 text-tertiary"
                      : "bg-primary/15 text-primary"
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-on-surface-variant">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
