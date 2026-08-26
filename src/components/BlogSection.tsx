import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useBlog } from "@/hooks/useBlog";

const BlogSection = () => {
  const { categories, posts, isLoading } = useBlog();
  const [active, setActive] = useState("All");
  const filtered = (active === "All" ? posts : posts.filter(p => p.category === active)).slice(0, 5);
  return <section id="blog" className="section-padding relative"><div className="section-divider absolute inset-x-0 top-0" />
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[.2em] text-[#ff5b3d]">Useful thinking</p><h2 className="text-4xl font-bold tracking-[-.04em] text-foreground md:text-6xl">Ideas you can put to work.</h2><p className="mt-5 max-w-xl leading-7 text-muted-foreground">Practical perspectives on building, improving, and operating digital products—not trend commentary for its own sake.</p></div>
        <motion.div initial={{opacity:0,x:24}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.65}} className="flex min-h-[190px] w-full max-w-xl flex-wrap items-center justify-center gap-3 lg:justify-end">
          {categories.map((cat,i)=><motion.button layout key={cat} type="button" aria-pressed={active===cat} onClick={()=>setActive(cat)} whileHover={{scale:1.06,y:-4}} whileTap={{scale:.96}} animate={{y:i%2===0?[0,-4,0]:[-3,2,-3]}} transition={{layout:{duration:.25},y:{duration:4+i*.35,repeat:Infinity,ease:"easeInOut"}}} className={`grid shrink-0 place-items-center rounded-full px-3 text-center text-[11px] font-bold leading-4 transition-colors ${active===cat ? "h-24 w-24 bg-[#151b2b] text-white shadow-[0_18px_38px_-22px_rgba(21,27,43,.8)]" : "h-20 w-20 border border-[#151b2b]/15 bg-white/70 text-[#151b2b] hover:bg-[#c8c9cb]"}`}>{cat}</motion.button>)}
        </motion.div>
      </div>
      {isLoading ? <div className="h-80 animate-pulse rounded-3xl bg-white/60" /> : <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post,i)=><motion.article key={post.slug} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} whileHover={{y:-6}} className={i===0?"md:col-span-2 lg:col-span-2":""}>
          <Link to={`/blog/${post.slug}`} className={`group flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 transition-shadow hover:shadow-[0_28px_70px_-48px_rgba(21,27,43,.65)] md:p-8 ${i===0?"min-h-[330px] border-[#151b2b] bg-[#151b2b] text-white":i===1?"min-h-[280px] border-[#151b2b]/10 bg-[#c8c9cb] text-[#151b2b]":"min-h-[280px] border-[#151b2b]/10 bg-white/65 text-[#151b2b]"}`}>
            <div className="flex items-center justify-between gap-4"><span className={`text-[10px] font-bold uppercase tracking-[.18em] ${i===0?"text-[#c8c9cb]":"text-slate-500"}`}>{post.category}</span><span className={`flex items-center gap-2 text-xs ${i===0?"text-slate-400":"text-slate-500"}`}><Clock size={13}/>{post.readTime}</span></div>
            <div className={i===0?"max-w-2xl":""}><h3 className={`${i===0?"text-3xl md:text-4xl":"text-2xl"} font-bold leading-[1.08] tracking-[-.035em]`}>{post.title}</h3><p className={`mt-5 line-clamp-3 text-sm leading-7 ${i===0?"text-slate-300":"text-slate-600"}`}>{post.excerpt}</p></div>
            <div className={`mt-8 flex items-center justify-between border-t pt-5 ${i===0?"border-white/10":"border-[#151b2b]/10"}`}><span className="text-xs font-bold uppercase tracking-[.15em]">Read article</span><span className={`grid h-9 w-9 place-items-center rounded-full transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${i===0?"bg-white text-[#151b2b]":"bg-[#151b2b] text-white"}`}><ArrowUpRight size={15}/></span></div>
          </Link>
        </motion.article>)}
      </div>}
    </div>
  </section>;
};
export default BlogSection;
