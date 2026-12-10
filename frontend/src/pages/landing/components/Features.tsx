import { motion } from "framer-motion";
import {
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  MessagesSquare,
  BarChart3,
  UserCheck,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "One job at a time",
    description:
      "A card deck instead of an endless list. Pass or like, and the deck never shows the same job twice: recommendations exclude everything you already swiped.",
  },
  {
    icon: UserCheck,
    title: "A profile worth reading",
    description:
      "Liking a job applies to it, and the API refuses the like until your summary, skills, experience and education are filled in. Recruiters get substance, not an empty application.",
  },
  {
    icon: SlidersHorizontal,
    title: "A score you can argue with",
    description:
      "Every match is broken down into skills, title, location and education, including the skills you have and the ones you are missing. No black box.",
  },
  {
    icon: ShieldCheck,
    title: "Roles enforced server-side",
    description:
      "Candidates swipe and apply. Recruiters post jobs, rank candidates and change application status. Every rule is checked in the API, not just hidden in the UI.",
  },
  {
    icon: MessagesSquare,
    title: "Messaging tied to a job",
    description:
      "Each thread belongs to one job and one candidate, with unread counts and read receipts stored per message.",
  },
  {
    icon: BarChart3,
    title: "Dashboards for both sides",
    description:
      "Recruiters get their pipeline, status breakdown and top jobs by applicants. Candidates get their swipe history and application status.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-neutral-900 tracking-tight mb-4"
          >
            What the app actually does.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-neutral-600"
          >
            Every item below is wired to the API in this repository.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group p-8 bg-white hover:bg-neutral-50 transition-colors duration-200"
            >
              <feature.icon className="w-6 h-6 text-brand-600 mb-6" />
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
