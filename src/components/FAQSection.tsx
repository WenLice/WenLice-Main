import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "How long does a typical project take?", a: "Project timelines vary based on scope and complexity. A simple website takes 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation." },
  { q: "What is your pricing model?", a: "We offer flexible pricing with three tiers (Starter, Professional, Enterprise) for each service. We also provide custom quotes for unique requirements. All projects include post-launch support." },
  { q: "Do you provide ongoing support after project delivery?", a: "Yes, all our packages include post-launch support ranging from 1 to 12 months depending on the tier. We also offer extended maintenance contracts for long-term partnerships." },
  { q: "Which technologies do you work with?", a: "We work with modern tech stacks including React, Node.js, Python, Flutter, AWS, Azure, GCP, and more. We choose the best technology for each project based on your specific requirements." },
  { q: "Can you work with our existing team?", a: "Absolutely. We offer team augmentation services and can seamlessly integrate with your existing development workflow, tools, and processes." },
  { q: "What industries do you specialize in?", a: "We serve multiple industries including Technology, Healthcare, Finance, E-commerce, Education, Manufacturing, and Logistics. Our diverse experience allows us to bring cross-industry best practices to every project." },
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="border-b border-border/30 last:border-0"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors pr-4">{faq.q}</span>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-secondary/50 shrink-0">
          {open ? <Minus size={14} className="text-primary" /> : <Plus size={14} className="text-muted-foreground" />}
        </div>
      </button>
      <motion.div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="text-sm text-muted-foreground leading-relaxed pb-5 pr-12">{faq.a}</p>
      </motion.div>
    </motion.div>
  );
};

const FAQSection = () => (
  <section className="section-padding relative">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.2em" }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-sm font-semibold text-primary uppercase mb-4">FAQ</motion.p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground font-display text-center">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h2>
      </motion.div>
      <div className="glass-card p-6 md:p-8">
        {faqs.map((faq, i) => (
          <FAQItem key={faq.q} faq={faq} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
