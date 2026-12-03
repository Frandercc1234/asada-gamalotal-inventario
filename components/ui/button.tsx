import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

const variantes: Record<Variant, string> = {
  primary:
    "bg-primary-hover text-white hover:bg-primary-deep disabled:bg-primary-hover/40",
  secondary:
    "border border-border-strong bg-white text-text-primary hover:bg-mist disabled:opacity-50",
  danger: "bg-danger text-white hover:bg-danger/90 disabled:bg-danger/40",
  ghost:
    "text-text-muted hover:bg-mist hover:text-text-primary disabled:opacity-50",
};

const tamanos: Record<Size, string> = {
  sm: "h-9 max-md:h-11 px-3 text-sm gap-1.5",
  md: "h-10 max-md:h-11 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

// Reutilizable para estilar <a>/<Link> como botón.
export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return cn(
    "inline-flex select-none items-center justify-center rounded-lg font-medium transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100",
    variantes[variant],
    tamanos[size],
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button className={cn(buttonClasses(variant, size), className)} {...props} />
  );
}
