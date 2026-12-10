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
      "Words from the job title found in your summary and experience. Exact title match takes the full share.",
  },
  {
    label: "Location",
    value: 10,
    detail:
      "Remote roles score full marks. Otherwise your location or a saved preferred location has to appear.",
  },
  {
    label: "Education",
    value: 10,
    detail: "Education history present on the profile.",
  },
];

export const Matching = () => {
  return (
    <section id="matching" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-neutral-900 tracking-tight mb-4"
            >
              The match score, in full.
            </motion.h2>
            <p className="text-lg text-neutral-600 mb-6">
              Matching is a readable scoring function, not a model. It runs in
              one service, and the same breakdown you see here is what the
              recruiter sees on their side.
            </p>
            <p className="text-sm text-neutral-500">
              Source: <code className="text-neutral-700">backend/app/Services/MatchingService.php</code>
            </p>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {weights.map((weight, index) => (
              <motion.div
                key={weight.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="py-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 items-baseline"
              >
                <span className="text-3xl font-semibold text-neutral-900 tabular-nums w-16">
                  {weight.value}
                </span>
                <div>
                  <div className="font-semibold text-neutral-900">
                    {weight.label}
                  </div>
                  <p className="text-neutral-600 text-sm mt-1">
                    {weight.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
