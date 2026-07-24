import { motion } from "framer-motion";
import { Building2, ShoppingCart, GraduationCap, Heart, Factory, Landmark, Truck, Zap } from "lucide-react";

const industries = [
  { icon: Building2, name: "Technology", desc: "SaaS, startups, and enterprise software" },
  { icon: ShoppingCart, name: "E-commerce", desc: "Online retail and marketplace platforms" },
  { icon: Heart, name: "Healthcare", desc: "HealthTech, telemedicine, and patient management" },
  { icon: Landmark, name: "Finance", desc: "FinTech, banking, and insurance solutions" },
  { icon: GraduationCap, name: "Education", desc: "EdTech, LMS, and e-learning platforms" },
  { icon: Factory, name: "Manufacturing", desc: "Industrial IoT and process automation" },
  { icon: Truck, name: "Logistics", desc: "Supply chain and fleet management" },
  { icon: Zap, name: "Energy", desc: "Smart grid and sustainability solutions" },
];

const IndustriesSection = () => (
  <section className="section-padding relative">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.2em" }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-sm font-semibold text-primary uppercase mb-4">Industries We Serve</motion.p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground font-display text-center">
          Solutions for <span className="gradient-text">Every Sector</span>
        </h2>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass-card p-5 text-center group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 bg-primary/[0.06] group-hover:bg-primary/10 transition-colors">
              <ind.icon size={20} className="text-primary/70" />
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">{ind.name}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{ind.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesSection;
