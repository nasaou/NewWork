import { motion } from "framer-motion";
import { Zap, Shield, Globe, Users, BarChart, Layers } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Matching",
    description:
      "Our AI algorithms analyze thousands of data points to connect you with the perfect opportunity in seconds.",
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description:
      "Every candidate and company is verified manually to ensure a safe and trustworthy ecosystem.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Access opportunities from top companies around the world, with support for remote and hybrid roles.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Built for hiring teams. Share notes, rate candidates, and make decisions together in real-time.",
  },
  {
    icon: BarChart,
    title: "Advanced Analytics",
    description:
      "Track your funnel, measure ROI, and optimize your hiring process with detailed insights.",
  },
  {
    icon: Layers,
    title: "Seamless Integration",
    description:
      "Connects with your favorite tools like Slack, Zoom, and Calendar to streamline your workflow.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-neutral-900 tracking-tight mb-4"
          >
            Everything you need to hire better.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-neutral-500"
          >
            Powerful features designed for modern teams and ambitious
            candidates.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[2000px]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -10, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
                damping: 20,
              }}
              whileHover={{
                y: -10,
                rotateX: 5,
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="group p-8 rounded-2xl bg-neutral-50 hover:bg-white border border-neutral-100 hover:border-neutral-200 hover:shadow-xl hover:shadow-neutral-200/50 transition-all duration-300 transform-gpu"
            >
              <div className="w-12 h-12 bg-white rounded-xl border border-neutral-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-brand-200 group-hover:bg-brand-50 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-neutral-600 group-hover:text-brand-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-neutral-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
