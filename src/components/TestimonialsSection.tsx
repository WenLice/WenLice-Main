import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  { name: "Himanshu", role: "Kankar Consultancy Service", quote: "WenLice delivered a robust consultancy platform that streamlined our client and project management. Professional execution and on-time delivery." },
  { name: "Om Nigam", role: "Pet Management Service", quote: "The pet management solution they built is intuitive and reliable. Our users love the scheduling and health tracking features." },
  { name: "GoExceed", role: "USA · Device & Asset Management", quote: "We now manage devices and assets in one place with full visibility. WenLice understood a complex operating model and made it feel simple." },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="section-padding relative">
    <div className="section-divider absolute inset-x-0 top-0" />
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2.25rem] border border-[#171927] bg-[#171927] text-white shadow-[0_30px_100px_-60px_rgba(23,25,39,.55)]">
        <div className="grid lg:grid-cols-[.72fr_1.28fr]">
          <div className="flex min-h-[420px] flex-col justify-between border-b border-white/10 p-8 md:p-12 lg:border-b-0 lg:border-r">
            <div><p className="text-sm font-semibold uppercase tracking-[.2em] text-[#ff8b76]">Client voices</p><h2 className="mt-10 text-4xl font-bold leading-[1.04] tracking-[-.04em] md:text-6xl">The best proof is a product that makes work easier.</h2></div>
            <div className="mt-12 flex items-center gap-2 text-sm text-slate-300"><div className="flex gap-1">{[1,2,3,4,5].map(n=><Star key={n} size={14} className={n <= 4 ? "fill-white text-white" : "text-slate-500"} />)}</div><span>4.1 client rating</span></div>
          </div>
          <div className="divide-y divide-white/10">
            {testimonials.map((t, i) => (
              <motion.blockquote key={t.name} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} whileHover={{ x: 7 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="grid gap-5 p-8 md:grid-cols-[auto_1fr] md:p-10">
                <Quote size={24} className="text-[#ff5b3d]" />
                <div><p className="text-lg leading-8 text-slate-100">“{t.quote}”</p><footer className="mt-5"><strong className="text-sm">{t.name}</strong><span className="ml-3 text-xs text-slate-400">{t.role}</span></footer></div>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default TestimonialsSection;
