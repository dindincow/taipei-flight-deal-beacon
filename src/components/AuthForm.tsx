import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { LoaderCircle, MailCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

type AuthMode = "sign-in" | "sign-up";

function friendlyAuthError(message: string): string {
  const normalized = message.toLowerCase();
  if (normalized.includes("invalid login credentials")) {
    return "Email 或密碼錯誤，請再試一次。";
  }
  if (normalized.includes("email not confirmed")) {
    return "請先完成 email 驗證，再登入。";
  }
  if (normalized.includes("user already registered")) {
    return "這個 email 已經註冊，請直接登入。";
  }
  if (normalized.includes("password")) {
    return "密碼至少需要 6 個字元，請再試一次。";
  }
  return "操作未完成，請稍後再試。";
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const isSignUp = mode === "sign-up";
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) {
      void navigate({ to: "/app", replace: true });
    }
  }, [loading, navigate, user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (isSignUp) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) {
          setError(friendlyAuthError(signUpError.message));
          return;
        }
        if (data.session) {
          await navigate({ to: "/app" });
          return;
        }
        setConfirmationEmail(email);
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) {
          setError(friendlyAuthError(signInError.message));
          return;
        }
        await navigate({ to: "/app" });
      }
    } catch {
      setError("網路連線似乎不穩定，請稍後再試。");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || user) {
    return (
      <div className="flex min-h-64 items-center justify-center" aria-label="Checking session">
        <LoaderCircle className="size-6 animate-spin text-primary" />
      </div>
    );
  }

  if (confirmationEmail) {
    return (
      <div className="rounded-2xl border border-primary/25 bg-primary/10 p-6 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <MailCheck className="size-6" />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-foreground">確認你的 email</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          我們寄了一封確認信到 <span className="text-foreground">{confirmationEmail}</span>。
          點擊信中的連結後，再回來登入。
        </p>
        <Button asChild className="mt-6 w-full">
          <Link to="/sign-in">回到登入</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit} aria-busy={submitting}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="user@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="h-11 bg-background/60"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            placeholder="At least 6 characters"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="h-11 bg-background/60"
          />
        </div>
        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="h-11 w-full" disabled={submitting}>
          {submitting ? <LoaderCircle className="animate-spin" /> : null}
          {submitting ? "Please wait…" : isSignUp ? "Create account / 註冊" : "Sign in / 登入"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {isSignUp ? "已經有帳號？" : "還沒有帳號？"}{" "}
        <Link
          to={isSignUp ? "/sign-in" : "/sign-up"}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {isSignUp ? "Sign in / 登入" : "Create account / 註冊"}
        </Link>
      </p>
    </>
  );
}
