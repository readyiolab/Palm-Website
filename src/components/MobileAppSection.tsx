import { motion } from "framer-motion";
import { Smartphone, CheckCircle2 } from "lucide-react";
import mobileMockup from "@/assets/mobile-app-mockup.jpg";

const features = [
  "Free Download",
  "Offline Mode",
  "Daily Insights"
];

const MobileAppSection = () => (
  <section id="mobile-app" className="py-32 relative overflow-hidden bg-background">
    {/* Background Accents */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-32 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full" />
    </div>

    <div className="container relative z-10">
      <div className="grid lg:grid-cols-2 gap-20 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-premium text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-8 border-glow shadow-sm">
            <Smartphone className="w-4 h-4" />
            Available on Mobile
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tighter leading-[1.1] text-foreground">
            Your Destiny, <br />
            <span className="gradient-text">In Your Pocket.</span>
          </h2>

          <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed font-medium">
            Access your AI destiny readings anytime, anywhere. Our mobile app brings the full power of astrology, palm reading, and numerology to your fingertips.
          </p>



          {/* App Store Badges */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* App Store */}
            <a href="#" className="transition-transform hover:scale-105 active:scale-95 group">
              <div className="bg-black text-white px-6 py-2.5 rounded-xl flex items-center gap-3 border border-white/10 shadow-2xl w-[200px]">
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
            <a href="#" className="transition-transform hover:scale-105 active:scale-95 group">
              <div className="bg-black text-white px-6 py-2.5 rounded-xl flex items-center gap-3 border border-white/10 shadow-2xl w-[200px]">
                <svg viewBox="0 0 512 512" className="w-7 h-7 fill-current">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-[10px] font-medium opacity-80 uppercase tracking-tighter">Get it on</p>
                  <p className="text-base font-bold font-sans -mt-1 tracking-tight">Google Play</p>
                </div>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right content: Mockup */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring", bounce: 0.3 }}
        >
          <div className="relative group">
            {/* Pulsing Aura */}
            <div className="absolute -inset-16 rounded-full bg-primary/10 blur-[80px] animate-pulse-glow" />

            <div className="relative p-3 glass-premium rounded-[3rem] border-glow shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden transition-transform duration-1000 group-hover:scale-[1.03]">
              <img
                src={mobileMockup}
                alt="AI Destiny mobile app mockup"
                loading="lazy"
                className="w-full max-w-sm rounded-[2.25rem] animate-float shadow-inner"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </div>


          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default MobileAppSection;
