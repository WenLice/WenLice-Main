import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useBlog } from "@/hooks/useBlog";

const BlogSection = () => {
  const { categories, posts: blogPosts, isLoading } = useBlog();
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? blogPosts.slice(0, 6) : blogPosts.filter((p) => p.category === active).slice(0, 6);

  return (
    <section id="blog" className="section-padding relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-sm font-semibold text-primary uppercase mb-4"
          >
            Resources
          </motion.p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground font-display text-center">
            Insights & <span className="gradient-text">Articles</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-lg mx-auto text-center">
            Expert perspectives on technology, design, and business transformation.
          </p>
        </motion.div>

        {/* Section visual - AI & ML / Insights theme */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden border border-border/40"
        >
          <img
            src="/blog-section-hero.png"
            alt=""
            className="w-full h-auto object-cover"
            style={{ maxHeight: "280px" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setActive(cat);
                document.getElementById("blog")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-border/30 animate-pulse" />
            ))}
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="glass-card p-6 flex flex-col h-full group hover:border-primary/30 transition-colors block"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary mb-3">{post.category}</span>
                <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/70">
                    <Clock size={12} />
                    {post.readTime}
                  </div>
                  <span className="text-xs font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
