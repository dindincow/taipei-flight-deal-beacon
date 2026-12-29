import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BellRing, LoaderCircle, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { getAppRedirect } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/app")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Your dashboard — Flight Price Notifier" },
      { name: "description", content: "Your Flight Price Notifier dashboard." },
      { property: "og:title", content: "Your dashboard — Flight Price Notifier" },
      { property: "og:description", content: "Your Flight Price Notifier dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppPage,
});

function AppPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const appRedirect = getAppRedirect(user);

  useEffect(() => {
    if (!loading && appRedirect && !signingOut) {
      void navigate({ to: appRedirect, replace: true });
    }
  }, [appRedirect, loading, navigate, signingOut]);

  const handleSignOut = async () => {
    setSigningOut(true);
    setError(null);
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
      setError("登出失敗，請再試一次。");
      setSigningOut(false);
      return;
    }
    await navigate({ to: "/", replace: true });
  };

  if (loading || appRedirect || !user) {
    return (
      <main
        className="flex min-h-screen items-center justify-center bg-background"
        aria-label="Loading dashboard"
      >
        <LoaderCircle className="size-7 animate-spin text-primary" />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Brand />
          <Button variant="outline" size="sm" onClick={handleSignOut} disabled={signingOut}>
            {signingOut ? <LoaderCircle className="animate-spin" /> : <LogOut />}
            Sign Out / 登出
          </Button>
        </div>
      </header>
      <main className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
          <div className="flex size-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-glow">
            <BellRing className="size-7" />
          </div>
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.24em] text-primary">
            Dashboard preview
          </p>
          <h1 className="mt-4 break-words text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
            Hi {user.email}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-foreground">
            你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
          </p>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
          <div className="mt-10 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
            You’re all set for what’s next.
          </div>
          {error ? (
            <p role="alert" className="mt-6 text-sm text-destructive">
              {error}
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}
