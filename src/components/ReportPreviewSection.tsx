import { motion } from "framer-motion";
import { User, Briefcase, Heart, DollarSign, Clock, Hash, Hand, ArrowRight, Star, Sparkles, Zap } from "lucide-react";
import reportPreview from "@/assets/report-preview.jpg";

const reports = [
  { icon: User, label: "Personality Blueprint", color: "text-vivid-indigo", bg: "bg-vivid-indigo/10" },
  { icon: Briefcase, label: "Career Path Prediction", color: "text-accent", bg: "bg-accent/10" },
  { icon: Heart, label: "Love & Relationship", color: "text-coral", bg: "bg-coral/10" },
  { icon: DollarSign, label: "Wealth Growth Insights", color: "text-sunshine", bg: "bg-sunshine/10" },
  { icon: Clock, label: "Life Timeline Breakdown", color: "text-sky", bg: "bg-sky/10" },
  { icon: Hash, label: "Numerology Deep Dive", color: "text-mint", bg: "bg-mint/10" },
  { icon: Hand, label: "Palm Reading Analysis", color: "text-primary", bg: "bg-primary/10" },
];

const ReportPreviewSection = () => (
  <section id="report-preview" className="py-32 relative overflow-hidden bg-background">
    {/* Atmospheric Background Crystals */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] rounded-full bright-blob-3 opacity-[0.07]" />
      <div className="absolute bottom-1/4 -left-20 w-[300px] h-[300px] rounded-full bright-blob-1 opacity-[0.05]" />
    </div>

    <div className="container relative z-10">
      <motion.div
        className="text-center mb-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-premium text-sky text-xs font-black uppercase tracking-[0.2em] mb-6 border-glow">
          <Star className="w-3.5 h-3.5 fill-sky" />
          The Final Insight
        </div>
        <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
          Your Personalized <br /> <span className="gradient-text">Report Includes.</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
          A truly multi-dimensional analysis exploring ever facet of your destiny through the lens of AI and ancient wisdom.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-16 items-center">
        {/* Left Column: Report Visual with Sparkles */}
        <motion.div
          className="lg:col-span-12 xl:col-span-6 relative flex justify-center order-2 xl:order-1"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative group">
            {/* Spinning decorative frame */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none -m-10">
              <div className="w-[115%] h-[115%] border border-dashed border-sky/20 rounded-full animate-spin-slow [animation-duration:35s]" />
              <div className="absolute w-[105%] h-[105%] border border-primary/10 rounded-full animate-spin-slow [animation-direction:reverse] [animation-duration:50s]" />
            </div>

            {/* Floating Sparkles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-sky/40"
                animate={{
                  y: [0, -60, 0],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.2, 0.5]
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  delay: i * 0.7
                }}
                style={{
                  top: `${15 + i * 12}%`,
                  left: `${10 + (i % 3) * 30}%`
                }}
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
            ))}

            <div className="relative z-10 p-4 glass-premium rounded-[3rem] border-glow shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-700">
              <img
                src={reportPreview}
                alt="Personalized report preview"
                className="w-full max-w-md mx-auto rounded-[2.5rem] shadow-inner brightness-[0.98]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />


            </div>
          </div>
        </motion.div>

        {/* Right Column: Grid of services */}
        <div className="lg:col-span-12 xl:col-span-6 grid sm:grid-cols-2 gap-4 order-1 xl:order-2">
          {reports.map((r, i) => (
            <motion.div
              key={r.label}
              className="group glass-premium rounded-[1.5rem] p-6 border-glow hover:bg-white transition-all duration-500 cursor-pointer flex items-center gap-5 shadow-sm hover:shadow-xl"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className={`w-12 h-12 rounded-xl ${r.bg} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <r.icon className={`w-6 h-6 ${r.color}`} />
              </div>
              <span className="font-display font-black text-foreground group-hover:text-primary transition-colors text-sm uppercase tracking-tight">
                {r.label}
              </span>

            </motion.div>
          ))}


        </div>
      </div>
    </div>
  </section>
);

export default ReportPreviewSection;
