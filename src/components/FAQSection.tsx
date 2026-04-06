import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Is AI astrology accurate?", a: "Our AI combines centuries of astrological knowledge with modern data analysis. While no prediction is 100% certain, our users consistently report surprisingly accurate insights about their personality and life patterns." },
  { q: "Can palm reading predict the future?", a: "Palm reading identifies patterns and tendencies in your life. Our AI analyzes hand line structures to provide insights about your character traits, potential challenges, and opportunities ahead." },
  { q: "What is a life path number?", a: "Your life path number is derived from your birth date using numerology. It reveals your life's purpose, natural talents, and the opportunities you'll encounter on your journey." },
  { q: "How does AI read palm lines?", a: "Our AI uses advanced computer vision to analyze the major and minor lines on your palm, including the heart line, head line, life line, and fate line, providing detailed interpretations." },
  { q: "Do I need birth time?", a: "Birth time is optional but recommended. It allows us to calculate your rising sign and provide more accurate astrological predictions. Without it, we still provide comprehensive insights." },
  { q: "Is my data secure?", a: "Absolutely. We use enterprise-grade encryption and never share your personal information. Your data is processed securely and you can request deletion at any time." },
];

const FAQSection = () => (
  <section id="faq" className="py-28 gradient-cosmic relative">
    <div className="absolute top-0 left-0 right-0 ornament-line" />
    <div className="container max-w-3xl">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-sunshine mb-4">Got Questions?</span>
        <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1] text-foreground">
           Frequently Asked <br /> <span className="gradient-text">Questions.</span>
        </h2>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="glass-premium rounded-2xl px-6 border-none border-glow">
              <AccordionTrigger className="text-left font-display font-semibold hover:no-underline py-6 text-[15px] text-foreground">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
