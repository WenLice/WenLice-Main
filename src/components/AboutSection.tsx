import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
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
    <motion.span ref={ref} className="text-4xl font-bold gradient-text font-display">
      {display}
    </motion.span>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-12 text-center w-full"
        >
          Why Choose Us
        </motion.p>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", damping: 20 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-display leading-tight text-center">
              Engineering <span className="gradient-text">Excellence</span>,
              <br />Delivered on Time
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 text-left">
              We combine deep technical expertise with a product-first mindset. Every line of code we write is in service of your business goals — no bloat, no shortcuts.
            </p>
            <div className="space-y-5 text-left">
              {points.map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3 group"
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
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-card p-7 text-center"
              >
                <AnimatedCounter value={s.value} suffix={s.suffix} />
                <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
