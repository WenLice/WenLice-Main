import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useMotionValue, useTransform } from "framer-motion";

const words = ["AI Solutions", "ML & Data", "Web Apps", "iOS Apps", "Cloud & DevOps"];

const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIndex < word.length) setCharIndex(charIndex + 1);
        else setTimeout(() => setDeleting(true), 1800);
      } else {
        if (charIndex > 0) setCharIndex(charIndex - 1);
        else { setDeleting(false); setWordIndex((prev) => (prev + 1) % words.length); }
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const orbX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-30, 30]);
  const orbY = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1080], [-30, 30]);

  return (
    <section
      onMouseMove={(e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); }}
      className="relative min-h-screen flex items-center justify-center section-padding pt-28 overflow-hidden"
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.025]" style={{
        backgroundImage: "linear-gradient(hsl(220 20% 75%) 1px, transparent 1px), linear-gradient(90deg, hsl(220 20% 75%) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* Parallax orbs - navy/silver tones */}
      <motion.div style={{ x: orbX, y: orbY }}
        className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}
      >
        <div className="w-full h-full rounded-full" style={{ background: "hsl(225 30% 50% / 0.07)" }} />
      </motion.div>
      <motion.div style={{ x: useTransform(orbX, v => -v * 0.5), y: useTransform(orbY, v => -v * 0.5) }}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[130px] pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2, delay: 0.5 }}
      >
        <div className="w-full h-full rounded-full" style={{ background: "hsl(220 15% 60% / 0.05)" }} />
      </motion.div>

      <div className="container mx-auto text-center relative z-10 max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-primary/15 bg-primary/5 backdrop-blur-sm mb-6"
        >
          <span className="glow-dot" />
          <span className="text-xs font-medium text-muted-foreground tracking-wide">Trusted by 5+ companies worldwide</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm md:text-base font-medium uppercase tracking-[0.25em] text-primary/70 mb-8"
        >
          Innovating Tomorrow — Today
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", damping: 20 }}
          className="text-5xl sm:text-6xl md:text-8xl font-extrabold leading-[1.05] tracking-tight text-balance font-display"
        >
          <span className="text-foreground">We Build</span><br />
          <span className="gradient-text text-glow">{words[wordIndex].substring(0, charIndex)}</span>
          <span className="inline-block w-[3px] h-[0.8em] bg-primary ml-1 align-middle animate-pulse" />
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed text-center"
        >
          End-to-end IT solutions — from stunning web applications to scalable cloud infrastructure. We turn your vision into reality.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#contact" className="btn-primary group">
            Start Your Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#services" className="btn-outline">Explore Services</a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          className="mt-24 relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, setIdx) => (
              <div key={setIdx} className="flex items-center gap-10 mx-5">
                {["React", "Swift", "TypeScript", "AWS", "Docker", "Kubernetes", "Node.js", "PostgreSQL", "GraphQL", "Terraform", "Python", "Flutter"].map((tech) => (
                  <span key={`${setIdx}-${tech}`} className="text-sm font-mono text-muted-foreground/55 tracking-wider uppercase">{tech}</span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-16">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
            <ChevronDown size={20} className="mx-auto text-muted-foreground/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
