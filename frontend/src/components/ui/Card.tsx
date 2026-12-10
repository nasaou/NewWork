import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/utils";

interface CardProps extends HTMLMotionProps<"div"> {
  noPadding?: boolean;
  /** Skip the entrance animation, for cards rendered above the fold. */
  static?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { className, children, noPadding = false, static: isStatic = false, ...props },
    ref
  ) => {
    const animation = isStatic
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
        };

    return (
      <motion.div
        ref={ref}
        {...animation}
        className={cn(
          "rounded-xl border border-line bg-surface text-ink shadow-card",
          !noPadding && "p-6",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";
