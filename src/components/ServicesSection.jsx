import { motion } from "framer-motion";
import { Smartphone, Globe, Layers, PenTool, BarChart3, Figma } from "lucide-react";

const services = [
  { icon: <Smartphone size={28} />, title: "Mobile App Design", desc: "Beautiful, intuitive mobile interfaces for iOS & Android.", accent: "primary" },
  { icon: <Globe size={28} />, title: "Website Design", desc: "Stunning responsive websites that convert visitors into customers.", accent: "accent" },
  { icon: <Layers size={28} />, title: "SaaS Design", desc: "Complex dashboard and SaaS product design made simple.", accent: "primary" },
  { icon: <PenTool size={28} />, title: "Brand Identity", desc: "Cohesive visual identities that tell your brand story.", accent: "accent" },
  { icon: <BarChart3 size={28} />, title: "UX Research", desc: "Data-driven insights to optimize user flows and conversions.", accent: "primary" },
  { icon: <Figma size={28} />, title: "Design Systems", desc: "Scalable component libraries for consistent product design.", accent: "accent" },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 bg-card/30 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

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
            className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase mb-4"
          >
            What I Offer
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What I <span className="text-gradient">Can Do</span> For You
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Crafting stunning visuals & seamless user experiences from concept to conversion.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group glass-card p-8 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
            >
              {/* Number watermark */}
              <span className="absolute top-4 right-6 text-7xl font-black text-foreground/[0.03] group-hover:text-primary/[0.08] transition-colors duration-500">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className={`w-14 h-14 rounded-xl ${s.accent === "accent" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {s.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              
              {/* Bottom accent line */}
              <motion.div
                className={`absolute bottom-0 left-0 h-0.5 ${s.accent === "accent" ? "bg-accent" : "bg-primary"}`}
                initial={{ width: "0%" }}
                whileInView={{ width: "30%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
