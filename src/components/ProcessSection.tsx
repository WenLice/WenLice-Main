import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Code2, Rocket } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Discovery", desc: "We learn your goals, audience, and technical requirements through deep consultation.", color: "220 20% 75%" },
  { icon: Lightbulb, title: "Strategy & Design", desc: "Architecture planning, UX wireframes, and technology stack selection.", color: "225 30% 65%" },
  { icon: Code2, title: "Development", desc: "Agile sprints with weekly demos, continuous integration, and quality assurance.", color: "215 25% 70%" },
  { icon: Rocket, title: "Launch & Scale", desc: "Deployment, monitoring, performance optimization, and ongoing support.", color: "230 20% 68%" },
];

const ProcessSection = () => (
  <section id="process" className="section-padding relative">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-20">
        <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">How We Work</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground font-display text-center">Our <span className="gradient-text">Process</span></h2>
      </motion.div>

      <div className="relative">
        <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px">
          <div className="w-full h-full" style={{ background: "linear-gradient(to bottom, hsl(220 20% 75% / 0.25), hsl(225 30% 65% / 0.15), transparent)" }} />
        </div>

        <div className="space-y-16">
          {steps.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, type: "spring", damping: 20 }}
              className={`relative flex items-start gap-8 md:gap-16 ${i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""}`}
            >
              <div className="hidden md:block md:w-1/2" />
              <div
                className="absolute left-8 md:left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center z-10 border-2 shrink-0"
                style={{ borderColor: `hsl(${s.color} / 0.3)`, background: `linear-gradient(135deg, hsl(${s.color} / 0.08), hsl(228 28% 13%))`, boxShadow: `0 0 30px -8px hsl(${s.color} / 0.2)` }}
              >
                <s.icon size={22} style={{ color: `hsl(${s.color})` }} />
              </div>
              <div className="pl-20 md:pl-0 md:w-1/2 min-w-0">
                <div className={i % 2 === 1 ? "md:ml-auto md:inline-block md:text-right md:max-w-sm" : ""}>
                  <span className="text-xs font-mono tracking-widest" style={{ color: `hsl(${s.color} / 0.5)` }}>0{i + 1}</span>
                  <h3 className="text-xl font-semibold text-foreground mt-1.5 mb-2.5 font-display">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProcessSection;
