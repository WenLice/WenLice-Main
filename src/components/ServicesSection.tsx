import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useServices } from "@/hooks/useServices";

const SERVICE_ORDER = [
  "ai-machine-learning",
  "database-management",
  "web-development",
  "mobile-app-development",
  "cloud-solutions",
  "cybersecurity",
  "ui-ux-design",
  "digital-transformation",
];

const ServiceCard = ({ service, index }: { service: import("@/hooks/useServices").ServiceItem; index: number }) => (
  <Link to={`/services/${service.slug}`}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="glass-card p-5 group cursor-pointer flex items-center gap-4 hover:border-primary/30 transition-colors relative"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `hsla(${service.color}, 0.08)` }}
      >
        <service.icon size={20} style={{ color: `hsl(${service.color})` }} />
      </div>
      <h3 className="text-sm font-semibold text-foreground flex-1">{service.title}</h3>
      <ArrowUpRight size={16} className="text-muted-foreground/30 group-hover:text-primary transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
    </motion.div>
  </Link>
);

const ServicesSection = () => {
  const { data: services, isLoading } = useServices();
  const orderedServices = [...services].sort(
    (a, b) => SERVICE_ORDER.indexOf(a.slug) - SERVICE_ORDER.indexOf(b.slug)
  );

  return (
    <section id="services" className="section-padding relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-20">
          <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.2em" }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="text-sm font-semibold text-primary uppercase mb-4">What We Do</motion.p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground font-display text-center">
            Services That <span className="gradient-text">Drive Results</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-lg mx-auto text-center">Comprehensive IT solutions tailored to accelerate your digital transformation.</p>
        </motion.div>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-20 rounded-xl bg-border/30 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {orderedServices.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
