import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

import { Brand } from "@/components/Brand";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden border-r border-border bg-secondary/20 lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute -left-24 top-1/3 size-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative">
          <Brand />
        </div>
        <div className="relative max-w-lg">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-primary">
            Flexible travel, smarter prices
          </p>
          <h2 className="text-5xl font-semibold leading-[1.08] tracking-[-0.04em] text-foreground xl:text-6xl">
            The best trips
            <br />
            <span className="text-gradient">start with a little patience.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
            Set your budget once. We’ll keep an eye on the route, so you can keep planning the part
            that matters.
          </p>
        </div>
        <div className="relative flex items-center gap-3 text-sm text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          Your account, your plans. Always in control.
        </div>
      </section>

      <section className="relative flex min-h-screen flex-col px-6 py-6 sm:px-10 lg:px-16">
        <div className="lg:hidden">
          <Brand />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-8">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary">
              Account access
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
        <p className="text-center text-xs text-muted-foreground">© 2026 Flight Price Notifier</p>
      </section>
    </main>
  );
}
