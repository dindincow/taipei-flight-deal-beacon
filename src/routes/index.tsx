import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  CalendarX2,
  Check,
  MailCheck,
  Plane,
  Radar,
  type LucideIcon,
} from "lucide-react";

import { Brand } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight Price Notifier — 機票降價通知" },
      {
        name: "description",
        content:
          "設定航線與目標價，機票降價就通知你。Set a route and a target price — we email you when the fare drops.",
      },
      { property: "og:title", content: "Flight Price Notifier — 機票降價通知" },
      {
        property: "og:description",
        content: "Set a route and a target price — we email you when the fare drops.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features: {
  number: string;
  title: string;
  englishTitle: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "盯緊熱門航線",
    englishTitle: "Always-on route watching",
    description: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
    icon: Radar,
  },
  {
    number: "02",
    title: "達標自動通知",
    englishTitle: "Target-price email alerts",
    description: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
    icon: MailCheck,
  },
  {
    number: "03",
    title: "隨時取消",
    englishTitle: "Cancel anytime",
    description: "月訂閱制，不想用隨時停，沒有綁約。",
    icon: CalendarX2,
  },
];

function Index() {
  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <header className="relative z-20 border-b border-border/60">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />
          <Button asChild size="sm" className="rounded-full px-4">
            <Link to="/sign-in">Sign in / 登入</Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative border-b border-border/60">
          <div className="absolute inset-0 bg-grid opacity-70" />
          <div className="absolute inset-0 bg-hero" />
          <div className="relative mx-auto grid max-w-7xl gap-16 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-24">
            <div className="max-w-2xl animate-fade-up">
              <div className="mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-primary">
                <span className="h-px w-8 bg-primary" />
                機票降價通知
              </div>
              <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
                Flight Price
                <br />
                <span className="text-gradient">Notifier</span>
              </h1>
              <h2 className="mt-8 max-w-xl text-2xl font-medium leading-snug tracking-[-0.025em] text-foreground sm:text-3xl">
                設定航線與目標價，機票降價就通知你
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                Set a route and a target price — we email you when the fare drops.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="h-12 rounded-full px-6 shadow-glow">
                  <Link to="/sign-up">
                    Get started / 開始使用
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="h-12 rounded-full px-5 text-muted-foreground"
                >
                  <a href="#features">
                    Explore features
                    <ArrowDown className="size-4" />
                  </a>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary" />
                  No constant refreshing
                </span>
                <span className="flex items-center gap-2">
                  <Check className="size-3.5 text-primary" />
                  Taipei departures
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:160ms] lg:mx-0 lg:justify-self-end">
              <div className="absolute -inset-10 rounded-full bg-primary/15 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card/85 p-6 shadow-glow backdrop-blur sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    Route watch
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs text-primary">
                    <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                    Monitoring
                  </span>
                </div>
                <div className="mt-12 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Taipei</p>
                    <p className="mt-1 text-4xl font-semibold tracking-[-0.05em] text-foreground">
                      TPE
                    </p>
                  </div>
                  <div className="relative flex h-12 w-24 items-center justify-center sm:w-32">
                    <div className="absolute h-px w-full bg-primary/35" />
                    <div className="relative flex size-10 items-center justify-center rounded-full border border-primary/30 bg-background text-primary">
                      <Plane className="size-4 -rotate-45" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Tokyo</p>
                    <p className="mt-1 text-4xl font-semibold tracking-[-0.05em] text-foreground">
                      TYO
                    </p>
                  </div>
                </div>
                <div className="mt-12 rounded-2xl border border-border bg-background/60 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                      <BellRing className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">降價就通知</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        We’ll email you when your target is met.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Also watching</span>
                  <span className="text-foreground">Seoul · SEL</span>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs text-foreground shadow-glow sm:-left-8">
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3" />
                </span>
                Your budget, on our radar
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">
                Why it works
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                Your budget. Our radar.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                把預算交給我們，把時間留給旅行。
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.number} delay={index * 100} className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs text-primary">{feature.number}</span>
                      <ArrowRight className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />
                    </div>
                    <div className="mt-8 flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">{feature.englishTitle}</p>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {feature.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Flight Price Notifier</p>
          <p>Made for flexible travelers.</p>
        </div>
      </footer>
    </div>
  );
}
