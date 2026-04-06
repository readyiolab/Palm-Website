import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { quote: "Surprisingly accurate insights about my career. The AI predicted my job change months before it happened.", name: "Sarah K.", role: "Marketing Manager" },
  { quote: "It felt like someone analyzed my life deeply. The personality breakdown was spot on and the wealth insights were eye-opening.", name: "James T.", role: "Entrepreneur" },
  { quote: "The question answers were incredibly helpful. I got clarity on decisions I'd been struggling with for years.", name: "Priya M.", role: "Software Engineer" },
  { quote: "I was skeptical at first, but the palm reading analysis was shockingly detailed. Highly recommend!", name: "Alex R.", role: "Designer" },
  { quote: "The numerology insights gave me a new perspective on my life path. Everything started making sense.", name: "Maria L.", role: "Teacher" },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section className="py-28 gradient-cosmic relative">
      <div className="absolute top-0 left-0 right-0 ornament-line" />
      <div className="container max-w-4xl">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">Testimonials</span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1] text-foreground">
            What Our <br /> <span className="gradient-text">Believers Say.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="glass-premium rounded-3xl p-10 sm:p-14 border-glow min-h-[280px] flex items-center justify-center">
            <Quote className="absolute top-8 left-8 w-10 h-10 text-primary/10" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-sunshine text-sunshine" />
                  ))}
                </div>
                <p className="text-foreground/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
                  "{testimonials[current].quote}"
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    {testimonials[current].name[0]}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground">{testimonials[current].name}</p>
                    <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full glass-premium border-glow flex items-center justify-center hover:bg-primary/10 transition-colors">
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? "bg-primary w-8" : "bg-muted-foreground/30"}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full glass-premium border-glow flex items-center justify-center hover:bg-primary/10 transition-colors">
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
