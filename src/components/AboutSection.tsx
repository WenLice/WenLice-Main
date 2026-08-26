import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRef, useEffect } from "react";

const stats = [
  { value: 10, suffix: "+", label: "Projects Delivered" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 1, suffix: "+", label: "Years Experience" },
  { value: 24, suffix: "/7", label: "Support Available" },
];

const points = [
  "Agile development with transparent timelines",
  "Dedicated project managers for every engagement",
  "Post-launch support and maintenance included",
  "Scalable architectures built from day one",
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (isInView) {
      animate(motionVal, value, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, value, motionVal]);

  return (
    <motion.span ref={ref} className="text-3xl font-bold text-white font-display">
      {display}
    </motion.span>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 w-full text-sm font-semibold uppercase tracking-[0.2em] text-[#ff5b3d]"
        >
          The way we partner
        </motion.p>
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", damping: 20 }}
          >
            <h2 className="mb-6 text-4xl font-bold leading-[1.05] tracking-[-.04em] text-foreground md:text-6xl">
              Less handoff. More ownership.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 text-left">
              Your product is not passed through layers of account management. The people shaping the strategy stay close to the design, the code, and the decisions that determine whether it succeeds.
            </p>
            <div className="grid gap-3 text-left sm:grid-cols-2">
              {points.map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group flex items-start gap-3 border-t border-[#171927]/10 py-4"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 shrink-0 group-hover:bg-primary/20 transition-colors">
                    <CheckCircle2 size={14} className="text-primary" />
                  </div>
                  <span className="text-sm text-foreground/80 leading-relaxed">{p}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, type: "spring", damping: 20 }}
            className="overflow-hidden rounded-[2rem] border border-[#151b2b] bg-[#151b2b] text-white shadow-[0_30px_100px_-60px_rgba(21,27,43,.6)]"
          >
            <div className="p-8 md:p-10">
              <p className="text-sm leading-7 text-blue-100">We measure good delivery by clarity, usefulness, and what the product enables after it leaves our hands.</p>
            </div>
            <div className="divide-y divide-white/10 border-t border-white/10">
              {stats.map((s, i) => (
                <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-center justify-between px-8 py-5 md:px-10"
              >
                <p className="text-xs uppercase tracking-[.15em] text-slate-400">{s.label}</p>
                <div className="flex items-center gap-4"><AnimatedCounter value={s.value} suffix={s.suffix} /><ArrowRight size={16} className="text-slate-500" /></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
