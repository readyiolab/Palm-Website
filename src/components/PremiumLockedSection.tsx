import { motion } from "framer-motion";
import { Lock, Briefcase, DollarSign, Heart, Clock, HelpCircle, Crown, Zap, Shield, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import premiumBlueprint from "@/assets/premium-blueprint.jpg";

const locked = [
  { icon: Briefcase, label: "Career & Business Direction", detail: "Strategic trajectory and optimal timing for major pivots." },
  { icon: DollarSign, label: "Wealth & Financial Growth", detail: "Prosperity windows and abundance blocks revealed." },
  { icon: Heart, label: "Love & Relationship Destiny", detail: "Soulmate connection timing and compatibility depth." },
  { icon: Clock, label: "Comprehensive Life Timeline", detail: "Significant milestones across the next 10-20 years." },
  { icon: HelpCircle, label: "10 Personal AI Answers", detail: "Specific guidance on your most pressing life questions." },
];

const stats = [
  { value: "50K+", label: "Soul Blueprints", icon: Star },
  { value: "98%", label: "Accuracy Rating", icon: Heart },
  { value: "Instant", label: "Neural Delivery", icon: Zap },
];

const PremiumLockedSection = () => (
  <section id="premium" className="py-36 relative overflow-hidden bg-background">
    {/* Majestic background layers */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bright-blob-1 opacity-10" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bright-blob-2 opacity-5" />
    </div>

    <div className="container relative z-10">
      <div className="grid lg:grid-cols-12 gap-16 items-center">

        {/* Left Column: Visual & Stats */}
        <div className="lg:col-span-12 xl:col-span-5 relative order-2 xl:order-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 relative"
          >
            {/* Rotating Sacred Geometry */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none -m-12">
              <div className="w-[120%] h-[120%] border border-accent/20 rounded-full animate-spin-slow" />
              <div className="absolute w-[110%] h-[110%] border border-primary/10 rounded-full animate-spin-slow [animation-direction:reverse] [animation-duration:30s]" />
            </div>

            <div className="relative group">
              <div className="p-4 glass-premium rounded-[3rem] border-glow shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden transition-transform duration-700 group-hover:scale-[1.02]">
                <img
                  src={premiumBlueprint}
                  alt="Premium life report"
                  className="w-full rounded-[2.5rem] shadow-inner brightness-[0.95]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />

                {/* Floating Lock Badge */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="glass-premium p-8 rounded-full border-glow shadow-2xl backdrop-blur-xl animate-pulse-glow">
                    <Lock className="w-12 h-12 text-accent" />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>


        </div>

        {/* Right Column: Content & Pricing Trigger */}
        <div className="lg:col-span-12 xl:col-span-7 xl:pl-8 order-1 xl:order-2">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-black uppercase tracking-[0.25em] mb-8 shadow-sm">
              <Crown className="w-4 h-4 fill-accent" />
              Elite Access
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
              Unlock Your <br />
              <span className="gradient-text-gold">Complete Blueprint.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl mb-12">
              The free preview is just the beginning. Transform your curiosity into clarity with a exhaustive analysis of your soul's journey.
            </p>

            <div className="space-y-4">
              {locked.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="group flex items-center gap-6 p-6 glass-premium rounded-[1.5rem] border-glow hover:bg-white transition-all duration-500 cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <div className="w-14 h-14 rounded-xl bg-muted/50 flex items-center justify-center shrink-0 group-hover:bg-accent/10 group-hover:rotate-3 transition-all duration-500">
                    <item.icon className="w-6 h-6 text-accent group-hover:scale-110" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">{item.label}</h4>
                    <p className="text-sm text-muted-foreground blur-[4px] select-none group-hover:blur-0 transition-all duration-700">
                      {item.detail}
                    </p>
                  </div>
                  <Lock className="w-5 h-5 text-muted-foreground/30 group-hover:text-accent group-hover:scale-110 transition-all" />
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 flex flex-col sm:flex-row items-center gap-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button size="lg" className="h-20 px-14 rounded-2xl text-xl font-black bg-accent hover:bg-accent/90 text-white shadow-[0_20px_40px_-12px_rgba(255,87,34,0.3)] hover:-translate-y-1.5 transition-all flex items-center gap-3 active:scale-95 group">
                Access Full Report
                <Zap className="w-6 h-6 fill-white group-hover:scale-125 transition-transform" />
              </Button>

            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default PremiumLockedSection;
