import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../../../components/ui/Button";

export const CTA = () => {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-neutral-200 bg-neutral-50 px-8 py-14 md:px-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-5">
            Two ways in.
          </h2>
          <p className="text-lg text-neutral-600 mb-10 max-w-xl mx-auto">
            Looking for work: build a profile, then swipe. Hiring: post a role
            and rank the candidates who liked it by their match score.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => (window.location.href = "/register")}
              className="h-12 px-8 text-base"
            >
              Create an account
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => (window.location.href = "/login")}
              className="h-12 px-8 text-base bg-white hover:bg-neutral-100 border-neutral-200"
            >
              Sign in
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
