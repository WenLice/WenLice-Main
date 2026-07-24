import { motion } from "framer-motion";

const clients = [
  "TechCorp", "InnovateTech", "DataFlow", "CloudNine", "SecureNet",
  "FinPredict", "HealthBridge", "RetailFlow", "LogiTrack", "EduLearn",
  "ManufactPro", "DataVault", "GreenEnergy", "SmartCity", "AeroSpace",
];

const ClientLogos = () => (
  <section className="py-16 px-6 relative overflow-hidden">
    <div className="section-divider absolute top-0 left-0 right-0" />
    <div className="container mx-auto max-w-6xl">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm font-semibold text-muted-foreground/60 uppercase tracking-[0.2em] mb-10"
      >
        Trusted by innovative companies
      </motion.p>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex overflow-hidden">
          <div className="flex items-center gap-12 animate-marquee">
            {[...clients, ...clients].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="text-sm font-semibold text-muted-foreground/30 whitespace-nowrap tracking-wider uppercase hover:text-muted-foreground/60 transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ClientLogos;
