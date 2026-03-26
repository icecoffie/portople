import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";

import imgFintech from "@/assets/portfolio-fintech.jpg";
import imgEcommerce from "@/assets/portfolio-ecommerce.jpg";
import imgHealth from "@/assets/portfolio-health.jpg";
import imgTravel from "@/assets/portfolio-travel.jpg";
import imgSocial from "@/assets/portfolio-social.jpg";
import imgCrm from "@/assets/portfolio-crm.jpg";

const projects = [
  { title: "Fintech Dashboard", category: "SaaS Design", image: imgFintech, url: "https://example.com" },
  { title: "E-Commerce App", category: "Mobile App", image: imgEcommerce, url: "https://example.com" },
  { title: "Health & Wellness", category: "Website Design", image: imgHealth, url: "https://example.com" },
  { title: "Travel Platform", category: "UX Research", image: imgTravel, url: "https://example.com" },
  { title: "Social Media App", category: "Mobile App", image: imgSocial, url: "https://example.com" },
  { title: "CRM Dashboard", category: "SaaS Design", image: imgCrm, url: "https://example.com" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-4"
          >
            Selected Work
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            A selection of projects that showcase my design philosophy and skills.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card group overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer block"
            >
              <div className="h-52 relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <motion.span
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    View Project <ArrowRight size={14} />
                  </motion.span>
                </div>
              </div>

              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">{p.title}</h3>
                  <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-secondary/80">{p.category}</span>
                </div>
                <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
