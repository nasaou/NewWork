import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../../../components/ui/Button";

const proofPoints = [
  "Swipe deck",
  "Match score, explained",
  "Messaging tied to a job",
];

export const Hero = () => {
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section className="relative overflow-hidden bg-paper pt-32 pb-20">
      <motion.div
        style={{ y: drift }}
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-brand-100/60 blur-3xl dark:bg-brand-900/40"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="meta-label">Job search without the forms</span>

            <h1 className="display-1 mt-5">
              Swipe through roles.
              <br />
              Apply to the ones that fit.
            </h1>

            <p className="lede mt-6 max-w-xl">
              NewWork shows one job at a time. Pass, or like it and apply with
              the profile you already built. Recruiters see who is interested
              before anyone fills in a form.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => (window.location.href = "/register")}
                className="h-12 px-7 text-base"
              >
                Create an account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                onClick={() => (window.location.href = "/login")}
                className="h-12 px-7 text-base"
              >
                Sign in
              </Button>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {proofPoints.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted">
                  <span className="h-1 w-1 rounded-full bg-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="meta-label">One card at a time</p>
                  <p className="title-2 mt-2">Senior React Developer</p>
                  <p className="text-sm text-muted">Atlas Studio · Remote</p>
                </div>
                <span className="numeral rounded-md bg-success-50 px-2.5 py-1 text-sm font-semibold text-success-700">
                  63%
                </span>
              </div>

              <div className="mt-5 space-y-2">
                {[
                  ["Skills", 33, 50],
                  ["Title", 10, 30],
                  ["Location", 10, 10],
                  ["Education", 10, 10],
                ].map(([label, value, max]) => (
                  <div key={label as string} className="flex items-center gap-3">
                    <span className="w-20 text-xs text-muted">{label}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${((value as number) / (max as number)) * 100}%` }}
                      />
                    </div>
                    <span className="numeral w-10 text-right text-xs text-muted">
                      {value as number}/{max as number}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="text-xs text-muted">
                  Missing: GraphQL
                </span>
                <span className="rounded-md border border-line px-2 py-1 text-xs text-ink-soft">
                  Like and apply
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
