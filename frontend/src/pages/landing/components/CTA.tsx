import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../../../components/ui/Button";

export const CTA = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-600/5 pattern-grid-lg" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold text-neutral-900 tracking-tight mb-8"
        >
          Ready to transform your <br />
          <span className="text-brand-600">hiring experience?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-neutral-500 mb-10 max-w-2xl mx-auto"
        >
          Join thousands of companies and candidates already using NewWork to
          find their perfect match.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            onClick={() => (window.location.href = "/register")}
            className="h-14 px-10 text-lg shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 transition-all hover:-translate-y-1"
          >
            Get Started for Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
