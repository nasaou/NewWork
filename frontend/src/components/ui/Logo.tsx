import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase } from "lucide-react";
import { cn } from "../../lib/utils";

interface LogoProps {
  className?: string;
  textClassName?: string;
  boxClassName?: string;
  showText?: boolean;
  animateOnScroll?: boolean;
}

export const Logo = ({
  className,
  textClassName,
  boxClassName,
  showText = true,
  animateOnScroll = false,
}: LogoProps) => {
  const { scrollY } = useScroll();

  // The mark trades the wordmark for the briefcase once the page moves, which
  // keeps the header compact without a second logo file.
  const opacityN = useTransform(scrollY, [0, 40], [1, 0]);
  const opacityIcon = useTransform(scrollY, [30, 70], [0, 1]);

  return (
    <div className={cn("flex items-center gap-2 group select-none", className)}>
      <div
        className={cn(
          "relative w-9 h-9 bg-brand-500 text-on-brand rounded-lg flex items-center justify-center transition-transform group-hover:-rotate-3",
          boxClassName
        )}
      >
        {animateOnScroll ? (
          <>
            <motion.span
              style={{ opacity: opacityN }}
              className="absolute font-display text-lg font-semibold"
            >
              N
            </motion.span>
            <motion.span style={{ opacity: opacityIcon }} className="absolute">
              <Briefcase className="w-4 h-4" strokeWidth={2.5} />
            </motion.span>
          </>
        ) : (
          <span className="font-display text-lg font-semibold">N</span>
        )}
      </div>

      {showText && (
        <span
          className={cn(
            "text-lg font-semibold tracking-tight text-ink",
            textClassName
          )}
        >
          NewWork
        </span>
      )}
    </div>
  );
};
