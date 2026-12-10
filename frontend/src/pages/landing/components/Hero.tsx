import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "../../../components/ui/Button";

const proofPoints = ["Swipe deck", "Match score, explained", "Direct messaging"];

export const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const rotateX = useTransform(scrollY, [0, 500], [0, 15]);
  const rotateY = useTransform(scrollY, [0, 500], [0, -10]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.9]);

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-neutral-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: y1, rotateX }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-brand-100/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-100/30 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-200 shadow-sm mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              <span className="text-sm font-medium text-neutral-600">
                Job search without the forms
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight leading-[1.08] mb-6">
              Swipe through roles.
              <br />
              <span className="text-brand-600">Apply to the ones that fit.</span>
            </h1>

            <p className="text-xl text-neutral-600 mb-8 max-w-lg leading-relaxed">
              NewWork shows one job at a time. Pass, or like it and apply with
              the profile you already built. Recruiters see who is interested
              before anyone fills in a form.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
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
                className="h-12 px-8 text-base bg-white hover:bg-neutral-50 border-neutral-200"
              >
                Sign in
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-600">
              {proofPoints.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-600" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative h-[600px] hidden lg:block">
            <motion.div
              style={{
                y: y1,
                opacity,
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }}
              className="absolute right-0 top-10 z-20"
            >
              <div className="w-[400px] bg-white rounded-2xl shadow-premium border border-neutral-200 p-6 rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white text-xl font-bold">
                      N
                    </div>
                    <div>
                      <h3 className="font-bold text-neutral-900">
                        Senior Product Designer
                      </h3>
                      <p className="text-sm text-neutral-500">
                        Remote · Full time
                      </p>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-success-50 text-success-700 text-xs font-bold">
                    92% match
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-neutral-100 rounded-full w-3/4" />
                  <div className="h-2 bg-neutral-100 rounded-full w-1/2" />
                  <div className="h-2 bg-neutral-100 rounded-full w-full" />
                </div>
                <div className="mt-6 flex gap-3">
                  <div className="flex-1 h-10 bg-neutral-900 rounded-lg" />
                  <div className="w-10 h-10 bg-neutral-100 rounded-lg" />
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ y: y2 }}
              className="absolute right-[120px] top-[200px] z-10"
            >
              <div className="w-[350px] bg-white/90 backdrop-blur-xl rounded-2xl shadow-float border border-neutral-200 p-6 rotate-[6deg] opacity-90">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                    AS
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">
                      Application sent
                    </h4>
                    <p className="text-xs text-neutral-500">Just now</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 flex-1 bg-success-500 rounded-full" />
                  <CheckCircle className="w-4 h-4 text-success-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
