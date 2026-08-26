import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const projects = [
  { title: "Kankar Consultancy", category: "Consulting platform", thumbnail: "/kankar-thumbnail.png", headline: "Client and project work, brought into one clear system.", description: "A focused consultancy platform built to simplify everyday coordination and give the team a more dependable view of its work.", bullets: ["Client and project management in one place", "Clearer workflows for daily coordination", "A platform designed to grow with the practice"] },
  { title: "Pet Management", category: "Web & mobile", thumbnail: "/pet-management-thumbnail.png", headline: "Everyday pet care, easier to organize and follow.", description: "An intuitive management experience that helps users stay on top of schedules, health information, and the details that matter over time.", bullets: ["Scheduling designed for repeat use", "Health information kept easy to access", "Consistent experience across web and mobile"] },
  { title: "GoExceed", category: "IoT & asset management", thumbnail: "/goexceed-thumbnail.png", headline: "Device and asset visibility without operational complexity.", description: "A connected management product that brings devices and assets into one operating view, making complex information easier to understand and act on.", bullets: ["Unified device and asset oversight", "Faster access to operational status", "Complex workflows presented with clarity"] },
];

const PortfolioSection = () => {
  const [active, setActive] = useState(0);
  const project = projects[active];

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % projects.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction: number) => setActive((active + direction + projects.length) % projects.length);

  return (
    <section id="portfolio" className="relative overflow-hidden px-2 py-14 md:py-16">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.82fr_1.18fr] lg:items-center lg:gap-20 lg:px-8">
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-[480px] overflow-hidden rounded-[2rem] border border-[#151b2b]/10 bg-[#ecebed] p-5 shadow-[0_30px_80px_-52px_rgba(21,27,43,.55)] sm:p-6">
            <div className="mb-5 flex items-center justify-between"><span className="flex items-center gap-2 text-xs font-bold text-[#151b2b]"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#151b2b] text-[9px] text-[#c8c9cb]">WL</span>WenLice</span><span className="text-[9px] font-bold uppercase tracking-[.2em] text-slate-500">Case 0{active + 1}</span></div>
            <AnimatePresence mode="wait">
              <motion.div key={project.title} initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -35 }} transition={{ duration: .42 }}>
                <h3 className="mb-4 text-2xl font-bold tracking-[-.035em] text-[#151b2b]">{project.title}</h3>
                <div className="overflow-hidden rounded-[1.4rem] border border-[#151b2b]/10 bg-white p-3"><div className="h-[185px] overflow-hidden rounded-[1rem] bg-slate-100 sm:h-[220px]"><motion.img initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: .9 }} src={project.thumbnail} alt={`${project.title} interface`} className="h-full w-full object-cover" /></div><div className="flex items-center justify-between px-2 pb-1 pt-4"><span className="text-[9px] font-bold uppercase tracking-[.16em] text-slate-500">{project.category}</span><ArrowUpRight size={15} className="text-[#151b2b]" /></div></div>
              </motion.div>
            </AnimatePresence>
            <motion.div key={active} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5, ease: "linear" }} className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#151b2b]" />
          </div>
          <div className="mt-4 flex justify-center gap-3"><button type="button" onClick={() => move(-1)} aria-label="Previous project" className="grid h-11 w-11 place-items-center rounded-full border border-[#151b2b]/15 bg-white transition hover:-translate-x-1"><ArrowLeft size={17} /></button><button type="button" onClick={() => move(1)} aria-label="Next project" className="grid h-11 w-11 place-items-center rounded-full border border-[#151b2b]/15 bg-white transition hover:translate-x-1"><ArrowRight size={17} /></button></div>
        </div>

        <div className="order-1 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div key={project.title} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: .42 }}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-[#777a80]">Selected work · 0{active + 1}</p>
              <h2 className="max-w-3xl text-4xl font-bold leading-[.98] tracking-[-.05em] text-foreground md:text-6xl">{project.headline}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{project.description}</p>
              <div className="mt-8 space-y-4">{project.bullets.map((bullet) => <div key={bullet} className="flex items-center gap-4 text-sm font-medium text-[#151b2b]"><span className="grid h-4 w-4 place-items-center rounded-full border border-[#151b2b]/20"><span className="h-1.5 w-1.5 rounded-full bg-[#151b2b]" /></span>{bullet}</div>)}</div>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#151b2b]">Discuss a similar challenge <ArrowRight size={15} /></a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
