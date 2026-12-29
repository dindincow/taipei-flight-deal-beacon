import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";
import { AuthLayout } from "@/components/AuthLayout";

export const Route = createFileRoute("/sign-up")({
  head: () => ({
    meta: [
      { title: "Create account — Flight Price Notifier" },
      { name: "description", content: "Create your Flight Price Notifier account." },
      { property: "og:title", content: "Create account — Flight Price Notifier" },
      { property: "og:description", content: "Create your Flight Price Notifier account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignUpPage,
});

function SignUpPage() {
  return (
    <AuthLayout title="Create your account" subtitle="建立帳號，讓下一個好價格主動找到你。">
      <AuthForm mode="sign-up" />
    </AuthLayout>
  );
}
