import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const avatarBase = "https://ui-avatars.com/api/?size=96&background=64748b&color=fff&bold=true&name=";

const testimonials = [
  {
    name: "Himanshu",
    role: "Kankar Consultancy Service",
    quote: "WenLice delivered a robust consultancy platform that streamlined our client and project management. Professional execution and on-time delivery.",
    rating: 5,
    avatar: avatarBase + "Himanshu",
  },
  {
    name: "Om Nigam",
    role: "Pet Management Service",
    quote: "The pet management solution they built is intuitive and reliable. Our users love the scheduling and health tracking features. Highly recommended.",
    rating: 5,
    avatar: avatarBase + "Om+Nigam",
  },
  {
    name: "GoExceed",
    role: "USA · Device & Asset Management",
    quote: "WenLice built our USA-based device management platform with SIM, location, and plan tracking. We now manage devices and assets in one place with full visibility.",
    rating: 5,
    avatar: avatarBase + "GoExceed",
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="section-padding relative">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-20">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.2em" }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-sm font-semibold text-primary uppercase mb-4">Testimonials</motion.p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground font-display text-center">
          What Our <span className="gradient-text">Clients Say</span>
        </h2>
        <p className="mt-5 text-muted-foreground max-w-lg mx-auto text-center">Trusted partnerships that deliver measurable impact.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card p-8 flex flex-col"
          >
            <Quote size={24} className="text-primary/20 mb-4" />
            <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">"{t.quote}"</p>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={14} className="fill-primary/60 text-primary/60" />
              ))}
            </div>
            <div className="flex items-center gap-4">
              <img
                src={t.avatar}
                alt=""
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20 shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-foreground font-display">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
