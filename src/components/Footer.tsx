import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="relative px-6 py-10">
    <div className="absolute left-1/2 top-0 h-px w-[400px] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    <div className="container mx-auto max-w-7xl pt-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <img src={logo} alt="Logo" className="h-8 w-8 rounded-lg" />
          <span className="text-base font-bold text-foreground font-display">WenLice</span>
        </motion.div>

        <div className="flex items-center gap-8">
          {footerLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
            >
              {l.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground/60">
          © 2026 WenLice. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
