import { Outlet } from "react-router-dom";
import { Logo } from "../components/ui/Logo";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

export const GuestLayout = () => {
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "NewWork helped me find my dream job in less than a week. The matching algorithm is incredible!",
      author: "Sarah Chen",
      role: "Senior Product Designer",
      company: "TechFlow",
    },
    {
      quote:
        "As a recruiter, this platform has saved us countless hours. The quality of candidates is unmatched.",
      author: "Michael Ross",
      role: "Head of Talent",
      company: "InnovateLabs",
    },
    {
      quote:
        "The most intuitive job board I've ever used. The interface is beautiful and easy to navigate.",
      author: "Emily Davis",
      role: "Frontend Developer",
      company: "Creative Studios",
    },
    {
      quote:
        "Finally, a platform that understands what modern companies are looking for in candidates.",
      author: "David Kim",
      role: "CTO",
      company: "Future Systems",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const activeTestimonial = testimonials[activeTestimonialIndex];

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Visuals */}
      <div className="hidden lg:flex relative bg-slate-900 text-white flex-col justify-between p-12 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Content */}
        <div className="relative z-10"></div>

        <div className="relative z-10 max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonialIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8 flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              <div className="relative mb-8">
                <h2 className="text-3xl font-medium leading-relaxed text-white mt-6">
                  "{activeTestimonial.quote}"
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-700 border border-blue-600 flex items-center justify-center font-bold text-lg shrink-0 text-white">
                  {activeTestimonial.author[0]}
                </div>
                <div>
                  <p className="font-bold text-lg text-white">
                    {activeTestimonial.author}
                  </p>
                  <p className="text-blue-200">
                    {activeTestimonial.role} at {activeTestimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress Indicators */}
          <div className="flex gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonialIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeTestimonialIndex
                    ? "w-8 bg-white"
                    : "w-2 bg-slate-700 hover:bg-slate-600"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Floating Stats/Cards Animation */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 z-0 pointer-events-none select-none opacity-50">
          {/* Visual decorations could go here */}
        </div>

        <div className="relative z-10 text-sm text-slate-400">
          © 2024 NewWork Inc. All rights reserved.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex flex-col justify-center items-center p-6 bg-white relative">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Logo />
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
};
