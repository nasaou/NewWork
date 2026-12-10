import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  AnimatePresence,
  animate,
} from "framer-motion";
import { useRef, useState } from "react";
import {
  CheckCircle2,
  Search,
  UserCircle2,
  Briefcase,
  X,
  Check,
} from "lucide-react";

const MOCK_JOBS = [
  {
    id: 1,
    title: "Senior React Dev",
    company: "TechCorp Inc.",
    salary: "$120k - $150k",
    type: "Remote",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Creative Studio",
    salary: "$90k - $110k",
    type: "Hybrid",
    color: "bg-purple-500",
  },
  {
    id: 3,
    title: "Backend Engineer",
    company: "DataFlow Systems",
    salary: "$130k - $160k",
    type: "On-site",
    color: "bg-emerald-500",
  },
];

export const ProductPreview = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  // Interactive Mockup State
  const [cards, setCards] = useState(MOCK_JOBS);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacityLike = useTransform(x, [0, 100], [0, 1]);
  const opacityNope = useTransform(x, [0, -100], [0, 1]);

  const handleDragEnd = (_: any, info: any) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (Math.abs(offset) > 100 || Math.abs(velocity) > 500) {
      setCards((prev) => prev.slice(1));
      x.set(0);
    } else {
      animate(x, 0, { type: "spring", stiffness: 300, damping: 20 });
    }
  };

  const handleSwipe = () => {
    setCards((prev) => prev.slice(1));
  };

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="py-32 bg-neutral-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-neutral-900"
          >
            How it works.
          </motion.h2>
          <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
            Three steps, and the deck remembers every job you passed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Steps */}
          <div className="space-y-12">
            {[
              {
                icon: UserCircle2,
                title: "Build the profile",
                desc: "Summary, skills, experience and education. Those four sections are the gate the API checks before it lets you apply.",
              },
              {
                icon: Search,
                title: "Swipe the deck",
                desc: "One open job at a time, none of them shown twice. A pass is silent; a like applies with a snapshot of your profile.",
              },
              {
                icon: CheckCircle2,
                title: "Talk to the recruiter",
                desc: "Each thread belongs to one job and one candidate. The recruiter shortlists, rejects or hires from their side, and the status shows up on your applications.",
              },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex gap-6"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                  <step.icon className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mini App Visual */}
          <div className="perspective-[2000px]">
            <motion.div
              style={{
                y,
                opacity,
                rotateX,
                scale,
                transformStyle: "preserve-3d",
              }}
              className="relative mx-auto w-full max-w-[300px]" // Reduced max-width for smaller phone
            >
              {/* Phone Frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden border-[6px] border-neutral-900 bg-white shadow-2xl aspect-[9/19]">
                {/* Dynamic Island / Notch */}
                <div className="absolute top-0 inset-x-0 h-6 bg-neutral-900 z-20 flex justify-center">
                  <div className="w-24 h-4 bg-black rounded-b-xl" />
                </div>

                {/* App Header */}
                <div className="pt-8 pb-3 px-5 flex items-center justify-between border-b border-neutral-100 bg-white z-10 relative">
                  <div className="w-6 h-6 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-[10px]">
                    N
                  </div>
                  <div className="w-6 h-6 bg-neutral-100 rounded-full" />
                </div>

                {/* App Content - Swipe Card Stack */}
                <div className="p-4 bg-neutral-50 h-full relative flex flex-col">
                  <div className="relative flex-1 mb-20 w-full">
                    <AnimatePresence>
                      {cards.map((card, index) => {
                        const isTop = index === 0;
                        return (
                          <motion.div
                            key={card.id}
                            style={{
                              zIndex: cards.length - index,
                              x: isTop ? x : 0,
                              rotate: isTop ? rotate : 0,
                              scale: isTop ? 1 : 0.95 - index * 0.05,
                              top: index * 10,
                            }}
                            drag={isTop ? "x" : false}
                            dragConstraints={{ left: -1000, right: 1000 }}
                            onDragEnd={handleDragEnd}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{
                              scale: isTop ? 1 : 0.95 - index * 0.05,
                              opacity: 1,
                              y: index * 10,
                            }}
                            exit={{ opacity: 0, x: 200, rotate: 20 }}
                            className="absolute inset-x-0 top-0 h-[280px] bg-white rounded-2xl shadow-xl overflow-hidden border border-neutral-100 flex flex-col cursor-grab active:cursor-grabbing"
                          >
                            {/* Card Image Area */}
                            <div
                              className={`h-3/5 ${card.color} relative group`}
                            >
                              <div className="absolute inset-0 flex items-center justify-center text-white/20">
                                <Briefcase className="w-12 h-12" />
                              </div>
                              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
                                <div className="font-bold text-lg">
                                  {card.title}
                                </div>
                                <div className="text-xs opacity-90">
                                  {card.company}
                                </div>
                              </div>

                              {/* Overlay Indicators */}
                              {isTop && (
                                <>
                                  <motion.div
                                    style={{ opacity: opacityLike }}
                                    className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-lg font-bold border-2 border-white transform -rotate-12"
                                  >
                                    LIKE
                                  </motion.div>
                                  <motion.div
                                    style={{ opacity: opacityNope }}
                                    className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold border-2 border-white transform rotate-12"
                                  >
                                    NOPE
                                  </motion.div>
                                </>
                              )}
                            </div>

                            {/* Card Details */}
                            <div className="p-4 flex-1 flex flex-col gap-2">
                              <div className="flex gap-2 flex-wrap">
                                <span className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[10px] font-medium">
                                  {card.type}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[10px] font-medium">
                                  {card.salary}
                                </span>
                              </div>
                              <p className="text-neutral-500 text-[10px] line-clamp-3 mt-1 leading-relaxed">
                                We are looking for an experienced developer to
                                join our core team. You will be working on
                                cutting-edge projects...
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>

                    {cards.length === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center text-center p-6">
                        <div>
                          <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Check className="w-6 h-6" />
                          </div>
                          <p className="text-sm text-neutral-500 font-medium">
                            You're all caught up!
                          </p>
                          <button
                            onClick={() => setCards(MOCK_JOBS)}
                            className="mt-4 text-xs text-brand-600 font-bold hover:underline"
                          >
                            Start Over
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Floating Action Buttons */}
                  <div className="absolute bottom-6 inset-x-8 flex justify-between items-center z-20">
                    <button
                      onClick={() => handleSwipe()}
                      className="w-12 h-12 rounded-full bg-white shadow-lg shadow-red-500/10 flex items-center justify-center text-red-500 border border-red-100 hover:scale-110 transition-transform active:scale-95"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleSwipe()}
                      className="w-12 h-12 rounded-full bg-brand-600 shadow-lg shadow-brand-500/30 flex items-center justify-center text-white hover:scale-110 transition-transform active:scale-95"
                    >
                      <Check className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="absolute bottom-1 inset-x-0 h-1 bg-neutral-900 mx-auto w-1/3 rounded-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
