import { motion } from "framer-motion";
import { ArrowDownRight, Code2, Lightbulb, MessageSquare, Rocket } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Discovery", eyebrow: "Listen", desc: "We align on goals, audience, constraints, and what success should look like." },
  { icon: Lightbulb, title: "Strategy & Design", eyebrow: "Shape", desc: "We turn the brief into a product plan, experience, and technical direction." },
  { icon: Code2, title: "Development", eyebrow: "Build", desc: "Focused sprints, weekly demos, continuous QA, and visible progress throughout." },
  { icon: Rocket, title: "Launch & Scale", eyebrow: "Grow", desc: "A measured release followed by monitoring, optimization, and ongoing support." },
];

const ProcessSection = () => (
  <section id="process" className="section-padding relative overflow-hidden">
    <div className="section-divider absolute inset-x-0 top-0" />
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-14 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[.2em] text-primary">How we work</p>
          <h2 className="text-4xl font-bold leading-[1.02] tracking-[-.04em] text-foreground md:text-6xl">Momentum without the mystery.</h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .65 }}
          className="w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-[#151b2b] bg-[#151b2b] p-6 text-white shadow-[0_26px_70px_-48px_rgba(21,27,43,.75)] lg:justify-self-end"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c8c9cb]">Delivery rhythm</p>
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8c9cb] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8c9cb]" />
              </span>
              Always visible
            </span>
          </div>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">Every phase creates something tangible and a clear decision about what comes next.</p>
          <div className="relative mt-7 px-1">
            <div className="absolute left-[7%] right-[7%] top-[7px] h-px bg-white/20" />
            <motion.span
              className="absolute top-0 z-10 h-[15px] w-[15px] -translate-x-1/2 rounded-full border-[3px] border-[#151b2b] bg-[#c8c9cb] shadow-[0_0_0_4px_rgba(200,201,203,.14)]"
              animate={{ left: ["12.5%", "12.5%", "37.5%", "37.5%", "62.5%", "62.5%", "87.5%", "87.5%", "12.5%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear", times: [0, .125, .25, .375, .5, .625, .75, .875, 1] }}
            />
            <div className="relative grid grid-cols-4 gap-2">
              {["Listen", "Shape", "Build", "Grow"].map((stage) => (
                <div key={stage} className="flex flex-col items-center gap-3">
                  <span className="h-[15px] w-[15px] rounded-full border border-white/25 bg-[#151b2b]" />
                  <span className="text-[9px] font-bold uppercase tracking-[.13em] text-slate-400">{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-[#171927]/10 bg-white/60">
        <div className="grid md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.article key={step.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}
              whileHover={{ y: -8, backgroundColor: "#fffdf8" }} className="group relative min-h-[330px] border-b border-[#171927]/10 p-7 last:border-b-0 md:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold tracking-[.18em] text-muted-foreground">0{i + 1}</span>
                <step.icon size={24} strokeWidth={1.7} className="text-primary" />
              </div>
              <div className="mt-20">
                <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-muted-foreground">{step.eyebrow}</p>
                <h3 className="text-2xl font-bold tracking-[-.025em] text-foreground">{step.title}</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{step.desc}</p>
              </div>
              <ArrowDownRight className="absolute bottom-7 right-7 text-primary/30 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </motion.article>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#171927]/10 bg-[#c8c9cb] px-7 py-5 text-[#171927]">
          <span className="text-sm font-semibold">Typical first useful release</span><span className="text-sm font-medium">4–12 weeks · shaped around scope and risk</span>
        </div>
      </div>
    </div>
  </section>
);

export default ProcessSection;
