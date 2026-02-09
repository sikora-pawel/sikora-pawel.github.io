"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-3 py-1 text-sm font-mono font-medium transition-colors ${
        variant === "accent"
          ? "bg-accent/15 text-accent border border-accent/30"
          : "bg-surface text-muted border border-border hover:bg-surface-hover hover:text-foreground"
      }`}
    >
      {children}
    </span>
  );
}
