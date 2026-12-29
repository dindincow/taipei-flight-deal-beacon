import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";
import { AuthLayout } from "@/components/AuthLayout";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign in — Flight Price Notifier" },
      { name: "description", content: "Sign in to your Flight Price Notifier account." },
      { property: "og:title", content: "Sign in — Flight Price Notifier" },
      { property: "og:description", content: "Sign in to your Flight Price Notifier account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignInPage,
});

function SignInPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="登入你的帳號，繼續追蹤下一趟旅程。">
      <AuthForm mode="sign-in" />
    </AuthLayout>
  );
}
