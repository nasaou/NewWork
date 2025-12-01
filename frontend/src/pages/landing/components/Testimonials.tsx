import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    content:
      "This platform completely changed how we hire. The AI matching is incredibly accurate, saving us hours of screening time.",
    author: "Sarah Chen",
    role: "Head of Talent, TechFlow",
    avatar: "SC",
  },
  {
    content:
      "I found my dream job in less than a week. The process was smooth, transparent, and actually enjoyable.",
    author: "Marcus Johnson",
    role: "Senior Developer",
    avatar: "MJ",
  },
  {
    content:
      "The best hiring experience we've had. The quality of candidates is consistently high.",
    author: "Emily Davis",
    role: "VP Engineering, StartUp Inc",
    avatar: "ED",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-neutral-900 mb-4">
            Trusted by industry leaders.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-xl hover:shadow-neutral-200/50 transition-shadow duration-300"
            >
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-neutral-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-neutral-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
