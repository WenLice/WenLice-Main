import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useServices } from "@/hooks/useServices";

const ORDER = ["ai-machine-learning","database-management","web-development","mobile-app-development","cloud-solutions","cybersecurity","ui-ux-design","digital-transformation"];

const ServicesSection = () => {
  const { data, isLoading } = useServices();
  const services = [...data].sort((a,b)=>ORDER.indexOf(a.slug)-ORDER.indexOf(b.slug));
  return <section id="services" className="section-padding relative overflow-hidden">
    <div className="section-divider absolute inset-x-0 top-0" />
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-14 grid gap-8 lg:grid-cols-[.92fr_1.08fr] lg:items-end">
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[.2em] text-[#ff5b3d]">What we solve</p><h2 className="text-4xl font-bold leading-[1.01] tracking-[-.045em] text-foreground md:text-[4.15rem]">One team for the difficult parts of digital growth.</h2></div>
        <div className="capability-signal lg:justify-self-end">
          <div className="capability-grid" />
          <motion.div className="capability-scan" animate={{ y: [0, 145, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3"><span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8c9cb] opacity-60"/><span className="relative inline-flex h-3 w-3 rounded-full bg-[#c8c9cb]"/></span><span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c8c9cb]">Connected capability</span></div>
            <p className="max-w-xl text-base leading-7 text-slate-200">From modernizing a critical platform to validating a new AI-enabled product, we connect strategy, experience, and engineering so progress does not get lost between vendors.</p>
            <div className="mt-6 flex items-center gap-3">{["Think", "Make", "Scale"].map((item, i) => <motion.span key={item} animate={{ opacity: [.45, 1, .45] }} transition={{ duration: 2.4, delay: i * .45, repeat: Infinity }} className="capability-node">{item}</motion.span>)}</div>
          </div>
        </div>
      </div>
      {isLoading ? <div className="h-96 animate-pulse rounded-3xl bg-white/70"/> :
      <div className="relative overflow-hidden rounded-[2rem] border border-[#171927]/10 bg-white/70 shadow-[0_30px_80px_-55px_rgba(23,25,39,.35)] backdrop-blur-sm">
        <div className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-[#171927]/10 lg:block" />
        <div className="grid lg:grid-cols-2">
          {services.map((service,i)=><motion.div key={service.slug} initial={{opacity:0,x:i%2?-18:18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} whileHover={{y:-3}} transition={{delay:(i%4)*.06}} className={`${i%2===0?"lg:col-start-1":"lg:col-start-2"} ${i<2?"lg:row-start-1":i<4?"lg:row-start-2":i<6?"lg:row-start-3":"lg:row-start-4"}`}>
            <Link to={`/services/${service.slug}`} className="group grid min-h-[150px] grid-cols-[auto_1fr_auto] items-start gap-5 border-b border-[#171927]/10 p-6 transition-colors hover:bg-[#fffdf8] md:p-7">
              <span className="mt-1 font-mono text-[11px] font-bold text-[#ff5b3d]">{String(i+1).padStart(2,"0")}</span>
              <div><div className="flex items-center gap-3"><service.icon size={20} strokeWidth={1.7} className="text-[#151b2b]"/><h3 className="text-xl font-bold tracking-[-.025em] text-[#171927]">{service.title}</h3></div><p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{service.desc}</p></div>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#171927]/10 text-[#151b2b] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#151b2b] group-hover:text-white"><ArrowUpRight size={16}/></span>
            </Link>
          </motion.div>)}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171927] px-7 py-5 text-white"><span className="text-sm font-semibold">The right scope starts with the right question.</span><a href="#contact" className="flex items-center gap-2 text-sm font-semibold text-[#ff8b76]">Tell us what is getting in the way <ArrowUpRight size={15}/></a></div>
      </div>}
    </div>
  </section>;
};
export default ServicesSection;
