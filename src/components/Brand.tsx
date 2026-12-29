import { Link } from "@tanstack/react-router";
import { Plane } from "lucide-react";

import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Flight Price Notifier home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow transition-transform duration-300 group-hover:-translate-y-0.5">
        <Plane className="size-4 -rotate-45" strokeWidth={2.2} />
      </span>
      <span className="text-sm font-semibold tracking-tight text-foreground">
        Flight Price <span className="text-primary">Notifier</span>
      </span>
    </Link>
  );
}
