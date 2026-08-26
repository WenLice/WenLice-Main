import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Building2, Factory, GraduationCap, Heart, Landmark, ShoppingCart, Truck, Zap } from "lucide-react";

const industries = [
  { icon: Building2, name:"Technology", desc:"SaaS, startups, and enterprise software", detail:"Scalable platforms and digital products designed for rapid iteration, adoption, and sustainable growth." },
  { icon: ShoppingCart, name:"E-commerce", desc:"Retail and marketplaces", detail:"Conversion-focused shopping experiences, operational tools, and connected commerce ecosystems." },
  { icon: Heart, name:"Healthcare", desc:"HealthTech and patient systems", detail:"Reliable, accessible products that simplify care workflows and strengthen patient engagement." },
  { icon: Landmark, name:"Finance", desc:"FinTech and insurance", detail:"Secure digital experiences that make complex financial services easier to understand and operate." },
  { icon: GraduationCap, name:"Education", desc:"Learning platforms", detail:"Engaging systems for learning delivery, progress tracking, administration, and collaboration." },
  { icon: Factory, name:"Manufacturing", desc:"Industrial IoT and automation", detail:"Connected operational products that turn production data into faster, clearer decisions." },
  { icon: Truck, name:"Logistics", desc:"Fleet and supply chain", detail:"Real-time visibility and workflow tools for assets, movement, planning, and fulfillment." },
  { icon: Zap, name:"Energy", desc:"Grid and sustainability", detail:"Digital infrastructure for monitoring, optimization, reporting, and smarter resource use." },
];

const IndustriesSection = () => {
  const [active,setActive] = useState(0);
  const selected = industries[active];
  return <section className="section-padding relative"><div className="section-divider absolute inset-x-0 top-0" />
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 grid gap-8 md:grid-cols-[1.05fr_.95fr] md:items-end">
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[.2em] text-[#ff5b3d]">Industry fluency</p><h2 className="text-4xl font-bold leading-[1.03] tracking-[-.04em] text-foreground md:text-6xl">Technology works better when it understands the work.</h2></div>
        <div className="industry-context md:justify-self-end">
          <p className="relative z-10 max-w-lg text-sm leading-6 text-slate-600">We bring cross-industry perspective without ignoring the workflows, risks, and expectations that make your sector distinct.</p>
          <div className="relative z-10 mt-7 grid grid-cols-3 gap-3">{["People", "Operations", "Risk"].map((item, i) => <motion.div key={item} animate={{y:[0,-5,0]}} transition={{duration:3.2,delay:i*.45,repeat:Infinity,ease:"easeInOut"}} className="industry-context-node"><span>0{i+1}</span>{item}</motion.div>)}</div>
          <div className="industry-context-line"><motion.i animate={{left:["4%","92%","4%"]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}} /></div>
        </div>
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-[#171927]/10 bg-white/70 shadow-[0_30px_80px_-55px_rgba(23,25,39,.35)] lg:grid lg:grid-cols-[.9fr_1.1fr]">
        <div className="grid grid-cols-2 border-b border-[#171927]/10 lg:border-b-0 lg:border-r">
          {industries.map((item,i)=><button key={item.name} type="button" onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)} className={`group flex min-h-[105px] items-center gap-3 border-b border-r border-[#171927]/10 p-4 text-left transition-colors sm:p-5 ${active===i?"bg-[#ff5b3d] text-[#171927]":"text-[#171927] hover:bg-[#fffdf8]"}`}>
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${active===i?"bg-white/30 text-[#171927]":"bg-[#151b2b]/10 text-[#151b2b]"}`}><item.icon size={18}/></span><div><span className={`text-[9px] font-bold ${active===i?"text-[#171927]/60":"text-slate-500"}`}>0{i+1}</span><h3 className="text-sm font-bold sm:text-base">{item.name}</h3></div>
          </button>)}
        </div>
        <div className="relative flex min-h-[420px] items-center overflow-hidden bg-[#151b2b] p-8 text-white md:p-12">
          <motion.div animate={{scale:[1,1.15,1]}} transition={{duration:7,repeat:Infinity}} className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl"/><div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#ff5b3d]/30 blur-3xl"/>
          <AnimatePresence mode="wait"><motion.div key={selected.name} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.28}} className="relative z-10 max-w-lg">
            <selected.icon size={42} strokeWidth={1.4} className="text-[#ff9b87]"/><p className="mt-10 text-xs font-bold uppercase tracking-[.2em] text-blue-100">{selected.desc}</p><h3 className="mt-4 text-4xl font-bold tracking-[-.04em] md:text-5xl">{selected.name}</h3><p className="mt-6 text-base leading-8 text-blue-100">{selected.detail}</p><a href="#contact" className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-[#ffb3a5]">Build for this industry <ArrowUpRight size={16}/></a>
          </motion.div></AnimatePresence>
        </div>
      </div>
    </div>
  </section>;
};
export default IndustriesSection;
