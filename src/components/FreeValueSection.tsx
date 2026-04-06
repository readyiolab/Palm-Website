import { motion } from "framer-motion";
import { Sparkles, Hash, Star, Hand, ArrowRight, Zap, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import freeVisual from "@/assets/free-insights-visual.jpg";

const features = [
  {
    icon: Sparkles,
    title: "Personality Traits",
    desc: "Uncover 4-6 deep insights into your character and hidden potential using advanced AI behavior analysis.",
    num: "01",
    color: "text-vivid-indigo"
  },
  {
    icon: Hash,
    title: "Life Path Number",
    desc: "Calculate your numerology-based life direction and discover the destiny sequence behind your birth date.",
    num: "02",
    color: "text-coral"
  },
  {
    icon: Star,
    title: "Astrology Themes",
    desc: "Identify key cosmic patterns and significant planetary influences currently shaping your life's journey.",
    num: "03",
    color: "text-sunshine"
  },
  {
    icon: Hand,
    title: "Palm Reading Lite",
    desc: "Experience AI-powered palm line detection. Upload a photo for a high-level scan of your major lines.",
    num: "04",
    color: "text-mint"
  },
];

const FreeValueSection = () => {
  return (
    <section id="free-value" className="py-32 relative overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 right-0 ornament-line opacity-50" />
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full bright-blob-1 opacity-20 blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full bright-blob-3 opacity-20 blur-[100px]" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">

          {/* Left Content: Image & Visuals */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Sacred Geometry Decorative Frame */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[120%] h-[120%] border border-dashed border-primary/20 rounded-full animate-spin-slow" />
              <div className="absolute w-[110%] h-[110%] border border-accent/10 rounded-full animate-spin-slow [animation-direction:reverse] [animation-duration:25s]" />
            </div>

            <div className="relative group">
              {/* Floating Particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary/40 blur-[1px]"
                  animate={{
                    y: [0, -40, 0],
                    x: [0, i % 2 === 0 ? 20 : -20, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                  style={{
                    top: `${20 + i * 15}%`,
                    left: `${10 + i * 15}%`
                  }}
                />
              ))}

              <div className="relative z-10 p-4 glass-premium rounded-[2.5rem] border-glow shadow-2xl overflow-hidden group-hover:translate-y-[-8px] transition-transform duration-500">
                <img
                  src={freeVisual}
                  alt="Free astrology insights"
                  className="w-full aspect-square object-cover rounded-[2rem] animate-float shadow-inner"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />


              </div>
            </div>
          </motion.div>

          {/* Right Content: Text & features */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                <Zap className="w-3 h-3 fill-primary" />
                Immediate Gratification
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
                <span className="gradient-text">Free Insights.</span> <br />
                No strings attached.
              </h2>
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Take your first step toward self-discovery. Our AI tools provide powerful baseline analysis at zero cost.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-5 mb-12">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="glass-premium rounded-[1.5rem] p-6 border-glow hover:bg-white/[0.95] transition-colors group relative overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center transition-all`}>
                        <f.icon className={`w-6 h-6 ${f.color}`} />
                      </div>
                      <span className="text-4xl font-display font-black text-muted/10 group-hover:text-primary/10 transition-colors">
                        {f.num}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </div>



                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Button size="lg" className="h-16 px-10 rounded-2xl text-lg font-bold glow-primary hover:-translate-y-1 transition-all flex items-center gap-2 group">
                Begin Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeValueSection;
