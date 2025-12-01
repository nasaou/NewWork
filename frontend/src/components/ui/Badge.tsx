import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "brand" | "success" | "warning";
}

export const Badge = ({ className, variant = "default", ...props }: BadgeProps) => {
  const variants = {
    default: "bg-neutral-900 text-neutral-50 hover:bg-neutral-900/80",
    secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-100/80",
    outline: "text-neutral-950 border border-neutral-200",
    brand: "bg-brand-100 text-brand-700 border border-brand-200",
    success: "bg-success-100 text-success-700 border border-success-200",
    warning: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
