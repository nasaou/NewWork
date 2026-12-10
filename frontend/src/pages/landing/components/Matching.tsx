import { motion } from "framer-motion";

const weights = [
  {
    label: "Skills",
    value: 50,
    detail:
      "Shared skills between the job and your profile. Each missing skill is listed by name.",
  },
  {
    label: "Title",
    value: 30,
    detail:
      "Words from the job title found in your summary and experience. An exact title match takes the full share.",
  },
  {
    label: "Location",
    value: 10,
    detail:
      "Remote roles score full marks. Otherwise your location, or a saved preferred location, has to appear.",
  },
  {
    label: "Education",
    value: 10,
    detail: "Education history present on the profile.",
  },
];

export const Matching = () => {
  return (
    <section id="matching" className="bg-surface py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="display-2"
          >
            The match score, in full.
          </motion.h2>
          <p className="lede mt-5">
            Matching is a readable scoring function, not a model. It runs in one
            service, and the breakdown a candidate sees is the one the recruiter
            sees on their side.
          </p>
          <p className="mt-6 font-mono text-xs text-muted">
            backend/app/Services/MatchingService.php
          </p>
        </div>

        <div className="border-t border-line">
          {weights.map((weight, index) => (
            <motion.div
              key={weight.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-1 border-b border-line py-6"
            >
              <span className="numeral w-14 text-3xl font-semibold text-ink">
                {weight.value}
              </span>
              <div>
                <div className="title-2">{weight.label}</div>
                <p className="body-copy mt-1">{weight.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
