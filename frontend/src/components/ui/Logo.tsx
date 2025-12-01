import { motion, useScroll, useTransform, useSpring } from "framer-motion";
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
  const smoothScroll = useSpring(scrollY, {
    stiffness: 100,
    damping: 20,
    mass: 1,
  });

  // Transform logic for scrolling with spring smoothing
  const opacityN = useTransform(smoothScroll, [0, 40], [1, 0]);
  const scaleN = useTransform(smoothScroll, [0, 40], [1, 0.5]);
  const rotateN = useTransform(smoothScroll, [0, 40], [0, -90]);

  const opacityIcon = useTransform(smoothScroll, [30, 70], [0, 1]);
  const scaleIcon = useTransform(smoothScroll, [30, 70], [0.5, 1]);
  const rotateIcon = useTransform(smoothScroll, [30, 70], [90, 0]);

  return (
    <div className={cn("flex items-center gap-2 group select-none", className)}>
      <div
        className={cn(
          "relative w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30 transition-transform group-hover:scale-105 group-hover:rotate-3 overflow-hidden",
          boxClassName
        )}
      >
        {animateOnScroll ? (
          <>
            <motion.span
              style={{ opacity: opacityN, scale: scaleN, rotate: rotateN }}
              className="absolute text-black font-bold text-xl origin-center"
            >
              N
            </motion.span>
            <motion.div
              style={{
                opacity: opacityIcon,
                scale: scaleIcon,
                rotate: rotateIcon,
              }}
              className="absolute flex items-center justify-center origin-center"
            >
              <Briefcase className="w-5 h-5 text-black" strokeWidth={2.5} />
            </motion.div>
          </>
        ) : (
          <span className="text-black font-bold text-xl">N</span>
        )}
      </div>

      {showText && (
        <span
          className={cn(
            "font-bold text-xl text-neutral-900 tracking-tight",
            textClassName
          )}
        >
          NewWork
        </span>
      )}
    </div>
  );
};
