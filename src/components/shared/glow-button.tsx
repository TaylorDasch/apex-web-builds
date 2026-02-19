"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "emerald" | "gold" | "ghost";
type Size = "sm" | "md" | "lg";

interface GlowButtonProps {
  variant?: Variant;
  size?: Size;
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variantStyles: Record<Variant, string> = {
  emerald:
    "bg-accent-emerald text-bg-primary hover:shadow-glow-emerald-lg shadow-glow-emerald",
  gold: "bg-accent-gold text-bg-primary hover:shadow-glow-gold-lg shadow-glow-gold",
  ghost:
    "bg-transparent border border-accent-emerald/40 text-accent-emerald hover:bg-accent-emerald/10 hover:border-accent-emerald",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-7 py-3 text-base",
  lg: "px-10 py-3.5 text-lg",
};

export function GlowButton({
  variant = "emerald",
  size = "md",
  children,
  href,
  className,
  onClick,
  type = "button",
}: GlowButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-[0.98]",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
