import { motion } from "framer-motion";
import { Sun, Hand, Hash, Cpu, Network, ShieldCheck, Activity, Layers, Sparkles } from "lucide-react";
import palmReading from "@/assets/palm-reading.jpg";

const methods = [
   {
      icon: Sun,
      title: "Vedic Wisdom Logic",
      desc: "Centuries of astronomical wisdom encoded into high-precision, predictive neural weights.",
      color: "text-vivid-indigo",
      bg: "bg-vivid-indigo/10",
      detail: "Planetary Transits"
   },
   {
      icon: Hand,
      title: "Neural Line Mapping",
      desc: "Sophisticated computer vision models extract the unique topography of your palm's ley lines.",
      color: "text-accent",
      bg: "bg-accent/10",
      detail: "Topographical Analysis"
   },
   {
      icon: Hash,
      title: "Quantum Synthesis",
      desc: "Deep learning models synchronize diverse data streams into one unified, holistic life blueprint.",
      color: "text-sunshine",
      bg: "bg-sunshine/10",
      detail: "Holistic Projection"
   },
];

const AITrustSection = () => (
   <section id="our-technology" className="py-36 relative overflow-hidden bg-background">
      {/* Tech-Spiritual Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
         style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: '48px 48px' }} />

      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent" />
         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent" />
         <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full" />
         <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full" />
      </div>

      <div className="container relative z-10">
         <div className="max-w-4xl mx-auto text-center mb-24">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-premium text-accent text-xs font-black uppercase tracking-[0.25em] mb-8 border-glow shadow-sm"
            >
               <Cpu className="w-4 h-4" />
               The Core Engine
            </motion.div>

            <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
               How AI Predicts <br /> <span className="gradient-text-gold">Your Future.</span>
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
               Our proprietary system merges ancient metaphysical frameworks with modern neural architectures to provide unprecedented accuracy.
            </p>
         </div>

         <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left Column: Innovative Cards */}
            <div className="lg:col-span-12 xl:col-span-6 space-y-4">
               {methods.map((m, i) => (
                  <motion.div
                     key={m.title}
                     className="group relative"
                     initial={{ opacity: 0, x: -40 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.15 }}
                  >
                     <div className="glass-premium p-8 rounded-[2rem] border-glow flex items-start gap-8 group-hover:bg-white transition-all duration-700 relative overflow-hidden shadow-sm hover:shadow-2xl">
                        {/* Decorative Background Number */}
                        <span className="absolute -top-4 -right-4 text-8xl font-black text-foreground/[0.02] select-none italic group-hover:text-accent/[0.05] transition-colors">{i + 1}</span>

                        <div className={`w-16 h-16 rounded-2xl ${m.bg} flex items-center justify-center shrink-0 border border-white/40 shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                           <m.icon className={`w-8 h-8 ${m.color}`} />
                        </div>

                        <div className="flex-1">
                           <div className="flex items-center gap-2 mb-2">
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 group-hover:text-accent transition-colors">Phase 0{i + 1}</span>
                              <div className="w-8 h-[1px] bg-border" />
                              <span className="text-[10px] font-bold text-foreground/40">{m.detail}</span>
                           </div>
                           <h3 className="text-2xl font-bold text-foreground mb-3">{m.title}</h3>
                           <p className="text-muted-foreground leading-relaxed">
                              {m.desc}
                           </p>
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>

            {/* Right Column: Visual Component */}
            <div className="lg:col-span-12 xl:col-span-6 flex justify-center">
               <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
               >
                  {/* Pulsing Aura */}
                  <div className="absolute -inset-12 rounded-full bg-primary/10 blur-[60px] animate-pulse-glow" />

                  {/* Spinning Sacred Geometry Accent */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none -m-16">
                     <div className="w-[120%] h-[120%] border border-primary/10 rounded-full animate-spin-slow [animation-duration:40s]" />
                     <div className="absolute w-[110%] h-[110%] border border-accent/5 rounded-full animate-spin-slow [animation-direction:reverse] [animation-duration:60s]" />
                  </div>

                  <div className="relative p-4 glass-premium rounded-[3rem] border-glow shadow-2xl overflow-hidden group">
                     <img
                        src={palmReading}
                        alt="AI palm reading visualization"
                        className="w-full max-w-md mx-auto aspect-square object-cover rounded-[2.5rem] brightness-[0.98] group-hover:scale-105 transition-transform duration-1000"
                     />
                     <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

                     {/* Floating Connection Nodes */}
                     <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                     >
                        {[...Array(5)].map((_, i) => (
                           <motion.div
                              key={i}
                              className="absolute w-2 h-2 rounded-full bg-accent/40 shadow-[0_0_10px_currentColor]"
                              animate={{
                                 scale: [1, 1.5, 1],
                                 opacity: [0.3, 0.8, 0.3],
                              }}
                              transition={{
                                 duration: 3 + i,
                                 repeat: Infinity,
                                 delay: i * 0.5
                              }}
                              style={{
                                 top: `${20 + i * 15}%`,
                                 left: `${30 + (i % 2) * 40}%`
                              }}
                           />
                        ))}
                     </motion.div>
                  </div>


               </motion.div>
            </div>
         </div>


      </div>
   </section>
);

export default AITrustSection;
