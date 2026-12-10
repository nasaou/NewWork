import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { ThemeToggle } from "../../../components/ui/ThemeToggle";
import { Logo } from "../../../components/ui/Logo";
import { cn } from "../../../lib/utils";

const links = [
  { label: "Features", id: "features" },
  { label: "How it works", id: "how-it-works" },
  { label: "Matching", id: "matching" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 40));

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors",
        scrolled
          ? "border-b border-line bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <Link to="/" aria-label="NewWork home">
          <Logo animateOnScroll />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => scrollToSection(event, link.id)}
              className="text-sm text-ink-soft transition-colors hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/login"
            className="hidden px-3 text-sm text-ink-soft transition-colors hover:text-brand-600 md:block"
          >
            Sign in
          </Link>
          <Button
            onClick={() => (window.location.href = "/register")}
            className="h-9 px-3 text-sm md:h-10 md:px-4"
          >
            Get started
          </Button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-6 pb-5 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => scrollToSection(event, link.id)}
                className="rounded-lg px-2 py-2 text-sm text-ink-soft hover:bg-surface-2"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/login"
              className="rounded-lg px-2 py-2 text-sm text-ink-soft hover:bg-surface-2"
            >
              Sign in
            </Link>
            <Button
              onClick={() => (window.location.href = "/register")}
              className="mt-2 w-full"
            >
              Get started
            </Button>
          </div>
        </div>
      )}
    </motion.nav>
  );
};
