import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container relative mx-auto flex h-[68px] max-w-7xl items-center justify-between rounded-[1.4rem] border border-[#171927]/10 bg-[#f8f5ee]/90 px-4 shadow-[0_18px_50px_-32px_rgba(21,27,43,.55)] backdrop-blur-xl sm:px-5">
        <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#151b2b]/30 to-transparent" />
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 rounded-xl focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <img src={logo} alt="WenLice logo" className="h-10 w-10 rounded-xl border border-[#151b2b]/10 shadow-sm" />
          <span className="flex flex-col"><span className="text-lg font-bold leading-none tracking-[-.035em] text-[#171927]">WenLice<span className="text-[#8b8e93]">.</span></span></span>
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <div className="flex items-center gap-1 rounded-full border border-[#171927]/8 bg-white/45 p-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="group relative rounded-full px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-[#c8c9cb]/35 hover:text-[#151b2b] focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                {l.label}
                <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#151b2b] transition-all group-hover:w-4" />
              </a>
            ))}
          </div>
        </div>

        <a
          href="#contact"
          className="group hidden items-center gap-3 rounded-full bg-[#151b2b] py-1.5 pl-5 pr-1.5 text-xs font-bold text-white shadow-lg shadow-slate-900/15 transition-transform hover:-translate-y-0.5 hover:bg-[#202a40] focus-visible:outline focus-visible:ring-2 focus-visible:ring-slate-700 md:inline-flex"
        >
          Start a project <span className="grid h-8 w-8 place-items-center rounded-full bg-[#c8c9cb] text-[#151b2b] transition-transform group-hover:rotate-45"><ArrowUpRight size={14} /></span>
        </a>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            className="rounded-full border border-[#151b2b]/10 bg-white/55 p-2.5 text-foreground focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary/50"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="nav-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-2 overflow-hidden rounded-[1.4rem] border border-[#171927]/10 bg-[#f8f5ee]/95 shadow-[0_20px_50px_-32px_rgba(21,27,43,.6)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2 p-4">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-[#c8c9cb]/30 hover:text-foreground focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#151b2b] px-5 py-3 text-center text-sm font-semibold text-white focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
