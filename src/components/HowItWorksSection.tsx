import { motion } from "framer-motion";
import { UserPlus, Camera, Brain, Unlock, Zap, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Celestial Identity",
    phase: "Phase 01",
    desc: "Enter your birth details to calibrate your cosmic frequency.",
    color: "text-vivid-indigo",
    bg: "bg-vivid-indigo/10"
  },
  {
    icon: Camera,
    title: "Neural Scan",
    phase: "Phase 02",
    desc: "Capture your palm lines with our high-precision AI vision sensor.",
    color: "text-coral",
    bg: "bg-coral/10"
  },
  {
    icon: Brain,
    title: "AI Synthesis",
    phase: "Phase 03",
    desc: "Our neural engine synchronizes 2.4 million data points for you.",
    color: "text-sunshine",
    bg: "bg-sunshine/10"
  },
  {
    icon: Unlock,
    title: "Destiny Revealed",
    phase: "Phase 04",
    desc: "Access your 35-page complete blueprint instantly.",
    color: "text-mint",
    bg: "bg-mint/10"
  },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="py-24 relative overflow-hidden bg-background">
    {/* Background Accents */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.02] blur-[120px] rounded-full" />
    </div>

    <div className="container relative z-10">
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full glass-premium text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6 border-glow shadow-sm">
          <Zap className="w-3.5 h-3.5 fill-primary" />
          The Journey
        </div>
        <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
          A Seamless <br /> <span className="gradient-text">Destiny Discovery.</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Uncover your complete life blueprint in less than 2 minutes through our advanced 4-phase process.
        </p>
      </motion.div>

      <div className="relative">
        {/* Horizontal Connector Line (Desktop) */}
        <div className="hidden lg:block absolute top-[45%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-border to-transparent z-0" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group h-full"
            >
              <div className="glass-premium rounded-[2.5rem] p-8 border-glow h-full flex flex-col items-center text-center hover:bg-white/[0.9] transition-all duration-500 hover:-translate-y-2 group shadow-sm hover:shadow-2xl">
                {/* Step Icon Box */}
                <div className="relative mb-8 pt-2">
                  <div className={`w-16 h-16 rounded-2xl ${s.bg} flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-700`}>
                    <s.icon className={`w-8 h-8 ${s.color}`} />
                  </div>

                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors tracking-tight">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
