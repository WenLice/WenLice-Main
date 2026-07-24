import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Kankar Consultancy Service",
    category: "Consulting & Web",
    desc: "End-to-end consultancy service platform with client management, project tracking, and streamlined communication for professional consulting workflows.",
    tech: ["React", "Node.js", "Tailwind"],
    gradient: "from-[hsl(220,20%,18%)] to-[hsl(225,25%,14%)]",
    thumbnail: "/kankar-thumbnail.png",
  },
  {
    title: "Pet Management Service",
    category: "Web & Mobile",
    desc: "Comprehensive pet care platform for scheduling, health records, grooming, and wellness — keeping pets and owners connected.",
    tech: ["React", "Firebase", "Mobile-ready"],
    gradient: "from-[hsl(215,22%,17%)] to-[hsl(220,28%,13%)]",
    thumbnail: "/pet-management-thumbnail.png",
  },
  {
    title: "GoExceed",
    category: "USA · IoT & Asset Management",
    desc: "USA-based platform to manage SIM-enabled devices with real-time location tracking, plan management, and person-to-asset mapping for full lifecycle control.",
    tech: [".NET", "React", "Azure", "C#", "Azure SQL"],
    gradient: "from-[hsl(228,20%,17%)] to-[hsl(230,25%,12%)]",
    thumbnail: "/goexceed-thumbnail.png",
  },
];

const PortfolioSection = () => (
  <section id="portfolio" className="section-padding relative">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-20">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.2em" }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-sm font-semibold text-primary uppercase mb-4">Our Work</motion.p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground font-display text-center">
          <span className="gradient-text">Projects</span>
        </h2>
        <p className="mt-5 text-muted-foreground max-w-lg mx-auto">A selection of impactful solutions we've delivered for our clients.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card group cursor-pointer overflow-hidden"
          >
            {/* Thumbnail / gradient header area */}
            <div className={`h-44 relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}>
              {project.thumbnail && (
                <img
                  src={project.thumbnail}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,hsl(220_20%_75%/0.06),transparent_50%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <span className="relative z-10 text-xs font-medium uppercase tracking-[0.2em] text-primary/90 drop-shadow-sm">{project.category}</span>
              <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110 bg-background/40 backdrop-blur-sm">
                <ArrowUpRight size={14} className="text-primary/80" />
              </div>
            </div>

            <div className="p-7">
              <h3 className="text-lg font-semibold text-foreground font-display mb-2 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full border border-border/50 text-muted-foreground bg-secondary/30">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PortfolioSection;
