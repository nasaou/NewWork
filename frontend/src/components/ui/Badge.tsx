import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "brand" | "success" | "warning";
}

export const Badge = ({ className, variant = "default", ...props }: BadgeProps) => {
  const variants = {
    default: "bg-ink text-paper",
    secondary: "bg-surface-2 text-ink-soft",
    outline: "text-ink border border-line",
    brand: "bg-brand-100 text-brand-700 border border-brand-200",
    success: "bg-success-100 text-success-700 border border-success-200",
    warning: "bg-brand-50 text-brand-600 border border-brand-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
