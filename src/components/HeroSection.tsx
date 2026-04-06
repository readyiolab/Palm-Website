import { motion } from "framer-motion";
import { Shield, Lock, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroCrystal from "@/assets/hero-crystal.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bright-blob-1" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] rounded-full bright-blob-2" />
        <div className="absolute top-1/3 right-1/3 w-[350px] h-[350px] rounded-full bright-blob-3" />
      </div>

      <div className="container relative z-10 flex flex-col lg:flex-row items-center gap-16 py-20">
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/10 text-xs font-semibold tracking-widest uppercase mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >

            <span className="text-accent">AI-Powered Destiny Reading</span>
          </motion.div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1] text-foreground">
            Discover Your <br />
            <span className="gradient-text">Destiny.</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium">
            Unlock your full personalized life blueprint with AI-powered palm reading, astrology, and deep numerology insights.
          </p>



          <motion.div
            className="flex items-center justify-center lg:justify-start gap-8 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Secure</span>
            <span className="flex items-center gap-2"><Lock className="w-4 h-4 text-accent" /> Private</span>
            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-sunshine" /> Instant</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bright-blob-1 animate-pulse-glow" />
            <div className="absolute -inset-12 border border-primary/10 rounded-full animate-spin-slow" />
            <img src={heroCrystal} alt="AI Destiny Crystal Ball" width={1024} height={1024} className="relative w-72 sm:w-80 lg:w-[480px] animate-float drop-shadow-2xl rounded-full" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 ornament-line" />
    </section>
  );
};

export default HeroSection;
