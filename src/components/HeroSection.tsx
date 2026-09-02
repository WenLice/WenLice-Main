import { motion } from "framer-motion";
import { ArrowRight, Check, MoveUpRight } from "lucide-react";

const delivery = [
  { no: "01", title: "Find the leverage", text: "Clarify the business problem, the user need, and the outcome worth building toward." },
  { no: "02", title: "Shape the product", text: "Turn complexity into a focused experience, a practical roadmap, and sound architecture." },
  { no: "03", title: "Ship with confidence", text: "Build in visible increments, validate continuously, and launch without operational surprises." },
];

const gridCells = Array.from({ length: 360 });

const HeroSection = () => (
  <section className="studio-hero relative min-h-screen overflow-hidden pt-24">
    <div className="studio-grid absolute inset-0" aria-hidden="true">
      {gridCells.map((_, index) => <span key={index} />)}
    </div>
    <motion.div className="studio-orb studio-orb-a" animate={{ x: [0, 35, -15, 0], y: [0, -25, 20, 0] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} />
    <motion.div className="studio-orb studio-orb-b" animate={{ x: [0, -28, 12, 0], y: [0, 30, -10, 0] }} transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }} />
    <div className="container relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-16 px-6 py-12 lg:-translate-y-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
      <div>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="studio-kicker mb-8">Innovating Tomorrow — Today</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }} className="max-w-4xl text-[3.25rem] font-semibold leading-[.95] tracking-[-.065em] text-[#171927] sm:text-6xl lg:text-[5.6rem]">Complex technology. <span className="studio-outline">Clear business</span> progress.</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">WenLice turns ambitious ideas into dependable web, mobile, AI, and cloud products—designed around the people who use them and the business they need to move.</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 }} className="mt-9 flex flex-wrap gap-3"><a href="#contact" className="studio-primary">Bring us the challenge <ArrowRight size={16} /></a><a href="#portfolio" className="studio-secondary">See what we have built <MoveUpRight size={16} /></a></motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }} className="mt-10 flex flex-wrap gap-x-6 gap-y-3">{["Senior team involvement", "Weekly working demos", "Support beyond launch"].map((item) => <span key={item} className="flex items-center gap-2 text-sm font-medium text-slate-600"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#c8c9cb] text-[#151b2b]"><Check size={12} /></span>{item}</span>)}</motion.div>
      </div>
      <div className="relative mx-auto w-full max-w-[510px]">
        <div className="mb-4 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-[.22em] text-slate-500"><span>Our delivery system</span><span>Strategy → Scale</span></div>
        <div className="space-y-3">{delivery.map((item, i) => <motion.article key={item.no} initial={{ opacity: 0, x: 45, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: i === 1 ? -1 : i === 2 ? .7 : 0 }} transition={{ delay: .25 + i * .12, duration: .6 }} whileHover={{ x: -8, rotate: 0 }} className={`studio-card ${i === 1 ? "studio-card-blue" : ""}`}><span className="font-mono text-xs font-bold">{item.no}</span><div><h3 className="text-xl font-bold tracking-[-.025em]">{item.title}</h3><p className="mt-2 text-sm leading-6 opacity-70">{item.text}</p></div><MoveUpRight size={18} /></motion.article>)}</div>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }} className="studio-seal"><span>THINK</span><span>DESIGN</span><span>BUILD</span><span>SCALE</span></motion.div>
      </div>
    </div>
    <div className="absolute bottom-0 left-1/2 h-px w-[400px] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
  </section>
);

export default HeroSection;
