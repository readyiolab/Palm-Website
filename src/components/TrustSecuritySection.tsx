import { motion } from "framer-motion";
import { CreditCard, ShieldCheck, Zap, MailX } from "lucide-react";

const badges = [
  { icon: CreditCard, label: "Secure Payment", desc: "256-bit SSL encryption" },
  { icon: ShieldCheck, label: "Data Privacy", desc: "GDPR compliant" },
  { icon: Zap, label: "Instant Delivery", desc: "Report in seconds" },
  { icon: MailX, label: "No Spam", desc: "We respect your inbox" },
];

const TrustSecuritySection = () => (
  <section className="py-20 relative">
    <div className="container">
      <div className="glass-premium rounded-3xl p-10 border-glow">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((b, i) => (
            <motion.div
              key={b.label}
              className="flex flex-col items-center gap-3 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl gradient-card flex items-center justify-center border border-border/50">
                <b.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <span className="text-sm font-display font-semibold block">{b.label}</span>
                <span className="text-xs text-muted-foreground">{b.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TrustSecuritySection;
