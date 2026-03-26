import { motion } from "framer-motion";
import { User, Award, Briefcase, ArrowUpRight } from "lucide-react";

const cards = [
  {
    icon: <User size={28} />,
    title: "Who I Am",
    desc: "A creative problem solver with a deep love for clean design and intuitive user experiences.",
    gradient: "from-primary/20 to-transparent",
  },
  {
    icon: <Award size={28} />,
    title: "Experience",
    desc: "8+ years designing for startups & enterprises across mobile, web, and SaaS products.",
    gradient: "from-accent/20 to-transparent",
  },
  {
    icon: <Briefcase size={28} />,
    title: "My Approach",
    desc: "Research-driven design thinking — blending user needs with business goals for maximum impact.",
    gradient: "from-primary/15 via-accent/10 to-transparent",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, hsl(250 80% 65%) 1px, transparent 0)",
        backgroundSize: "40px 40px"
      }} />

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
            Get to know me
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            I'm Ridho — a passionate UI/UX designer who thrives on crafting pixel-perfect, 
            user-centered digital products that drive real business results.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {cards.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative glass-card p-8 hover:border-primary/50 transition-all duration-300 overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  {item.title}
                  <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 text-primary transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
