import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Star, TrendingUp } from "lucide-react";
import { useService } from "@/hooks/useServices";
import { SeoHead } from "@/components/SeoHead";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleField from "@/components/ParticleField";

const randomProjectCount = () => `${Math.floor(Math.random() * 2) + 2}+`;

const ServiceDetail = () => {
  const { slug } = useParams();
  const { data: service, isLoading } = useService(slug);
  const displayProjects = useMemo(() => randomProjectCount(), [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h1>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background relative">
      <SeoHead title={`${service.title} | WenLice`} description={service.desc} path={`/services/${service.slug}`} />
      <ParticleField />
      <div id="main-content" className="relative z-10">
        <Navbar />

        {/* Hero */}
        <section className="pt-28 pb-16 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-card/60 to-background" />
          <div className="container mx-auto max-w-6xl relative">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Link to="/#services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
                <ArrowLeft size={14} /> Back to Services
              </Link>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `hsla(${service.color}, 0.1)` }}>
                  <Icon size={32} style={{ color: `hsl(${service.color})` }} />
                </div>
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold text-foreground font-display mb-2">{service.title}</h1>
                  <p className="text-muted-foreground text-lg text-center">{service.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <div className="glass-card px-6 py-4 text-center">
                  <p className="text-2xl font-bold gradient-text">{displayProjects}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Projects</p>
                </div>
                <div className="glass-card px-6 py-4 text-center">
                  <p className="text-2xl font-bold gradient-text">{service.stats.satisfaction}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Satisfaction</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Overview */}
        <section className="section-padding">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-3">
                <h2 className="text-2xl font-bold text-foreground font-display mb-6">Overview</h2>
                <p className="text-muted-foreground leading-relaxed text-base mb-8">{service.overview}</p>
                <h3 className="text-lg font-semibold text-foreground mb-4">Key Benefits</h3>
                <div className="grid grid-cols-2 gap-3">
                  {service.benefits.map((b) => (
                    <div key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check size={14} className="text-primary shrink-0" /> {b}
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-5">
                <div className="glass-card p-6">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.techStack.map((t) => (
                      <span key={t} className="text-xs px-3 py-1.5 rounded-full border border-border/50 text-muted-foreground bg-secondary/30">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-6">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">What You Get</h3>
                  <ul className="space-y-3">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section-padding relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="container mx-auto max-w-6xl">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-bold text-foreground font-display mb-12 text-center">
              Our <span className="gradient-text">Process</span>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((p, i) => (
                <motion.div key={p.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6 relative">
                  <span className="text-xs font-bold text-primary/40 uppercase tracking-widest mb-3 block">Step {i + 1}</span>
                  <h3 className="text-base font-semibold text-foreground mb-2">{p.step}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.detail}</p>
                  {i < service.process.length - 1 && (
                    <ArrowRight size={16} className="text-primary/20 absolute top-6 right-4 hidden lg:block" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study */}
        <section className="section-padding relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="container mx-auto max-w-6xl">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-bold text-foreground font-display mb-12 text-center">
              Success <span className="gradient-text">Story</span>
            </motion.h2>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-8 md:p-10">
              <div className="flex flex-col lg:flex-row gap-10">
                <div className="lg:w-3/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary/10">
                      <Star size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{service.caseStudy.client}</h3>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{service.caseStudy.industry}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">Challenge</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.caseStudy.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">Solution</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.caseStudy.solution}</p>
                    </div>
                  </div>
                </div>
                <div className="lg:w-2/5">
                  <div className="glass-card p-6 bg-primary/[0.03]">
                    <div className="flex items-center gap-2 mb-5">
                      <TrendingUp size={16} className="text-primary" />
                      <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Results Achieved</h4>
                    </div>
                    <ul className="space-y-3">
                      {service.caseStudy.results.map((r) => (
                        <li key={r} className="flex items-center gap-3 text-sm">
                          <Check size={14} className="text-primary shrink-0" />
                          <span className="text-foreground font-medium">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section-padding relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="container mx-auto max-w-6xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground font-display mb-3">
                Investment <span className="gradient-text">Options</span>
              </h2>
              <p className="text-muted-foreground text-sm text-center">Choose the package that best fits your project scope and budget.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.pricing.map((plan, i) => (
                <motion.div
                  key={plan.tier}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass-card p-7 flex flex-col relative ${plan.popular ? "border-primary/30 ring-1 ring-primary/10" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="text-xs font-semibold px-4 py-1 rounded-full bg-primary text-primary-foreground">Most Popular</span>
                    </div>
                  )}
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">{plan.tier}</h3>
                  <p className="text-3xl font-bold text-foreground font-display mb-1">{plan.price}</p>
                  <p className="text-xs text-muted-foreground mb-6">{plan.duration}</p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check size={14} className="text-primary shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <a href="/#contact" className={plan.popular ? "btn-primary text-center justify-center" : "btn-outline text-center justify-center"}>
                    Get Started
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl md:text-4xl font-bold text-foreground font-display mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground mb-8 text-center">Let's discuss your project and see how we can help you achieve your goals.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/#contact" className="btn-primary">Start Your Project</a>
                <a href="/#contact" className="btn-outline">Book Free Consultation</a>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default ServiceDetail;
