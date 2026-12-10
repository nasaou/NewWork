import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, SlidersHorizontal, UserCheck } from "lucide-react";
import { cn } from "../../../lib/utils";
import { PhoneDemo, type PhoneScreen } from "./PhoneDemo";

const steps: {
  screen: PhoneScreen;
  icon: typeof Layers;
  title: string;
  description: string;
}[] = [
  {
    screen: "deck",
    icon: Layers,
    title: "Swipe the deck",
    description:
      "One open job at a time, none of them shown twice. A pass is silent; a like applies with a snapshot of your profile.",
  },
  {
    screen: "match",
    icon: SlidersHorizontal,
    title: "See why it matches",
    description:
      "Every score breaks into skills, title, location and education, with the skills you have and the ones you are missing.",
  },
  {
    screen: "applicants",
    icon: UserCheck,
    title: "Shortlist and talk",
    description:
      "The recruiter sees who liked the job, ranked by score, and opens a thread on that job from the same screen.",
  },
];

export const ProductPreview = () => {
  const [screen, setScreen] = useState<PhoneScreen>("deck");

  return (
    <section id="how-it-works" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="display-2"
          >
            How it works.
          </motion.h2>
          <p className="lede mt-4">
            Three screens, the ones in the app. Pick one to see it.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-14 md:grid-cols-2">
          <div className="space-y-3">
            {steps.map((step, index) => {
              const active = screen === step.screen;
              return (
                <button
                  key={step.screen}
                  type="button"
                  onClick={() => setScreen(step.screen)}
                  aria-pressed={active}
                  className={cn(
                    "w-full rounded-xl border p-5 text-left transition-colors",
                    active
                      ? "border-brand-500 bg-brand-50"
                      : "border-line bg-surface hover:border-brand-200"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg border",
                        active
                          ? "border-brand-200 bg-surface text-brand-600"
                          : "border-line bg-surface-2 text-muted"
                      )}
                    >
                      <step.icon className="h-4 w-4" />
                    </span>
                    <span className="title-2">{step.title}</span>
                    <span className="ml-auto text-xs text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="body-copy mt-3">{step.description}</p>
                </button>
              );
            })}
          </div>

          <PhoneDemo screen={screen} onScreenChange={setScreen} />
        </div>
      </div>
    </section>
  );
};
