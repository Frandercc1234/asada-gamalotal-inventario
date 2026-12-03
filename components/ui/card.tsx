import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-white p-5 sm:p-6",
        className,
      )}
      {...props}
    />
  );
}

type BadgeTone = "gray" | "green" | "red" | "amber" | "sky";

const tonos: Record<BadgeTone, string> = {
  gray: "bg-surface text-text-muted ring-border",
  green: "bg-success-bg text-success ring-success/20",
  red: "bg-danger-bg text-danger ring-danger/20",
  amber: "bg-warning-bg text-warning-ink ring-warning/25",
  sky: "bg-primary/10 text-primary-hover ring-primary/20",
};

export function Badge({
  className,
  tone = "gray",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium leading-5 ring-1 ring-inset",
        tonos[tone],
        className,
      )}
      {...props}
    />
  );
}
