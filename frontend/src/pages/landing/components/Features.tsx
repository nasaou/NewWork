import { motion } from "framer-motion";
import {
  Layers,
  UserCheck,
  SlidersHorizontal,
  ShieldCheck,
  MessagesSquare,
  BarChart3,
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
      "Recruiters get their pipeline, status breakdown and top jobs by applicants. Candidates get their application status and profile completeness.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="border-y border-line bg-paper py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="display-2"
          >
            What the app actually does.
          </motion.h2>
          <p className="lede mt-4">
            Every item below is wired to the API in this repository.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.04, duration: 0.35 }}
              className="bg-surface p-7 transition-colors hover:bg-surface-2/60"
            >
              <feature.icon className="h-5 w-5 text-brand-500" />
              <h3 className="title-2 mt-5">{feature.title}</h3>
              <p className="body-copy mt-2">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
