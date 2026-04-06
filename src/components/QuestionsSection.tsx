import { motion } from "framer-motion";
import { MessageCircle, Briefcase, Heart, DollarSign, TrendingUp, User, Compass } from "lucide-react";

const questions = [
  { icon: TrendingUp, label: "Career growth and opportunities" },
  { icon: Briefcase, label: "Business decisions and timing" },
  { icon: Heart, label: "Love and relationships compatibility" },
  { icon: DollarSign, label: "Financial direction and investments" },
  { icon: User, label: "Personal strengths and growth" },
  { icon: Compass, label: "Life purpose and direction" },
];

const QuestionsSection = () => (
  <section className="py-28 relative">
    <div className="container max-w-3xl">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

        <h2 className="text-3xl sm:text-5xl font-bold mb-5 text-foreground">Ask 10 Personal Questions</h2>
        <p className="text-lg text-muted-foreground">After unlocking your report, ask anything about your life path:</p>
      </motion.div>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <motion.div key={q.label} className="glass-premium rounded-2xl p-5 flex items-center gap-5 border-glow group" initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <q.icon className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-semibold text-foreground">{q.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.p className="text-center text-sm text-muted-foreground mt-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Custom + predefined questions supported
      </motion.p>
    </div>
  </section>
);

export default QuestionsSection;
