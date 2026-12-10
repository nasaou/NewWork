import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../../../components/ui/Button";

export const CTA = () => {
  return (
    <section className="bg-paper py-24">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-line bg-surface px-8 py-14 text-center md:px-16"
        >
          <h2 className="display-2">Two ways in.</h2>
          <p className="lede mx-auto mt-4 max-w-xl">
            Looking for work: build a profile, then swipe. Hiring: post a role
            and rank the candidates who liked it by their match score.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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
        </motion.div>
      </div>
    </section>
  );
};
