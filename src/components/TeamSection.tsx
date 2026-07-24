import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";

const team = [
  {
    name: "Rajesh Kumar",
    role: "Founder & CEO",
    bio: "15+ years in IT consulting. Former tech lead at Infosys.",
    initials: "RK",
    color: "220 20% 75%",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Priya Sharma",
    role: "CTO",
    bio: "Cloud architecture expert. AWS certified solutions architect.",
    initials: "PS",
    color: "225 30% 65%",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Amit Patel",
    role: "Head of Design",
    bio: "Award-winning UI/UX designer with 10+ years of experience.",
    initials: "AP",
    color: "215 25% 70%",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sneha Reddy",
    role: "Head of AI/ML",
    bio: "PhD in Machine Learning. Published researcher and AI strategist.",
    initials: "SR",
    color: "230 20% 68%",
    linkedin: "#",
    twitter: "#",
  },
];

const TeamSection = () => (
  <section id="team" className="section-padding relative">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-sm font-semibold text-primary uppercase mb-4"
        >
          Our Team
        </motion.p>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground font-display text-center">
          Meet the <span className="gradient-text">Experts</span>
        </h2>
        <p className="mt-5 text-muted-foreground max-w-lg mx-auto text-center">
          A passionate team of engineers, designers, and strategists dedicated to your success.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-6 text-center group"
          >
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold transition-transform duration-300 group-hover:scale-105"
              style={{
                background: `hsla(${member.color}, 0.1)`,
                color: `hsl(${member.color})`,
              }}
            >
              {member.initials}
            </div>
            <h3 className="text-base font-semibold text-foreground mb-0.5">{member.name}</h3>
            <p className="text-xs font-medium text-primary mb-3">{member.role}</p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">{member.bio}</p>
            <div className="flex items-center justify-center gap-3">
              <a href={member.linkedin} className="w-8 h-8 rounded-lg flex items-center justify-center bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <Linkedin size={14} />
              </a>
              <a href={member.twitter} className="w-8 h-8 rounded-lg flex items-center justify-center bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <Twitter size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
