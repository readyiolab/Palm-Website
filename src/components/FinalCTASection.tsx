import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  "Free Download",
  "Offline Mode",
  "Daily Insights"
];

const FinalCTASection = () => (
  <section className="py-32 relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.03] blur-[140px] rounded-full" />
    </div>

    <div className="container relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl lg:text-7xl font-bold mb-8 tracking-tighter leading-tight text-foreground uppercase">
          Unlock Your <br /> <span className="gradient-text">Destiny Now.</span>
        </h2>

        <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-16 leading-relaxed font-medium">
          Get your complete life blueprint with career, love, wealth predictions and answers to 10 personal questions.
        </p>

        <div className="flex flex-col items-center gap-12">
          {/* Main CTA */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button className="bg-primary text-primary-foreground font-bold px-16 py-8 text-2xl rounded-2xl shadow-[0_20px_50px_rgba(var(--primary),0.3)] hover:bg-primary/90 transition-all flex items-center gap-3">
              Get Full Report

            </Button>
          </motion.div>



          {/* App Store Icons */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
            {/* App Store */}
            <a href="#" className="transition-transform hover:scale-105 active:scale-95">
              <div className="bg-black text-white px-6 py-2.5 rounded-xl flex items-center gap-3 border border-white/10 shadow-xl w-[200px]">
                <svg viewBox="0 0 384 512" className="w-7 h-7 fill-current mb-1">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-[10px] font-medium opacity-80 uppercase tracking-tighter">Download on the</p>
                  <p className="text-lg font-bold font-sans -mt-1 tracking-tight">App Store</p>
                </div>
              </div>
            </a>

            {/* Google Play */}
            <a href="#" className="transition-transform hover:scale-105 active:scale-95">
              <div className="bg-black text-white px-6 py-2.5 rounded-xl flex items-center gap-3 border border-white/10 shadow-xl w-[200px]">
                <svg viewBox="0 0 512 512" className="w-7 h-7 fill-current">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-[10px] font-medium opacity-80 uppercase tracking-tighter">Get it on</p>
                  <p className="text-lg font-bold font-sans -mt-1 tracking-tight">Google Play</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default FinalCTASection;
