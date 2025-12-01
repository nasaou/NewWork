import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "../../../components/ui/Button";

export const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // 3D Scroll Transformations
  const rotateX = useTransform(scrollY, [0, 500], [0, 15]);
  const rotateY = useTransform(scrollY, [0, 500], [0, -10]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.9]);

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-neutral-50 perspective-[1000px]">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: y1, rotateX }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-brand-100/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-[20%] -left-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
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
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span className="text-sm font-medium text-neutral-600">
                The Future of Hiring is Here
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight leading-[1.1] mb-6">
              Find your next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-blue-400">
                dream career.
              </span>
            </h1>

            <p className="text-xl text-neutral-500 mb-8 max-w-lg leading-relaxed">
              Experience a new way of hiring. AI-powered matching, verified
              skills, and a seamless experience for candidates and recruiters.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => (window.location.href = "/register")}
                className="h-12 px-8 text-base shadow-xl shadow-brand-500/20 hover:shadow-brand-500/40 transition-all hover:-translate-y-1"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="secondary"
                onClick={() => (window.location.href = "/login")}
                className="h-12 px-8 text-base bg-white hover:bg-neutral-50 border-neutral-200"
              >
                Sign In
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-neutral-500">
              {["Verified Companies", "Smart Matching", "Secure Data"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    {item}
                  </div>
                )
              )}
            </div>
          </motion.div>

          {/* Hero Visual */}
          <div className="relative h-[600px] hidden lg:block perspective-[2000px]">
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
              {/* Main Card */}
              <div className="w-[400px] bg-white rounded-2xl shadow-2xl shadow-brand-900/10 border border-neutral-200 p-6 rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white text-xl font-bold">
                      G
                    </div>
                    <div>
                      <h3 className="font-bold text-neutral-900">
                        Senior Product Designer
                      </h3>
                      <p className="text-sm text-neutral-500">
                        Google • Remote
                      </p>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold">
                    98% Match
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
              {/* Secondary Card */}
              <div className="w-[350px] bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-neutral-200 p-6 rotate-[6deg] opacity-90">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                    AS
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">
                      Application Sent
                    </h4>
                    <p className="text-xs text-neutral-500">Just now</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 flex-1 bg-green-500 rounded-full" />
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[50px] bottom-[100px] z-30"
            >
              <div className="bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 border border-neutral-100">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-neutral-700">
                  Recruiters active now
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
