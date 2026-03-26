import { motion } from "framer-motion";
import { Phone, CalendarDays, ArrowRight, Sparkles, Github, Linkedin } from "lucide-react";
import heroImage from "@/assets/hero-portrait.png";
import GradientBackground from "./GradientBackground";

const stats = [
  { value: "40+", label: "Business" },
  { value: "20+", label: "Countries" },
  { value: "11+", label: "Industries" },
];

const floatingVariants = {
  animate: {
    y: [0, -15, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-12 overflow-hidden relative">
      <GradientBackground />

      {/* Fallback gradient */}
      <div className="absolute inset-0 hero-bg pointer-events-none" style={{ zIndex: 0, opacity: 0.5 }} />

      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-accent/10 blur-[120px]"
        />
      </div>

      <div className="container relative" style={{ zIndex: 2 }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 text-muted-foreground text-sm mb-6"
            >
              <Sparkles size={14} className="text-primary" />
              Hi 👋, Ready to Launch Your Next Product?
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold leading-tight mb-2"
            >
              A UI/UX Design You'll Be{" "}
              <span className="text-gradient relative">
                Proud Of
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-1 bg-primary/50 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  style={{ originX: 0 }}
                />
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mb-4"
            >
              <span className="text-4xl md:text-6xl font-extrabold text-foreground block">
                Ridhoillah
              </span>
              <span className="text-primary text-lg md:text-xl font-semibold block mt-1">
                Product-Focused UI/UX Designer
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-muted-foreground text-base md:text-lg max-w-md mb-6"
            >
              From Wireframes to Wow — 8+ Years of Designing Seamless Mobile & Web Experiences that Users Love.
            </motion.p>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <motion.a
                href="https://github.com/ridhoillah"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-secondary/80 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/ridhoillah"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-secondary/80 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Linkedin size={18} />
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.a
                href="#connect"
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(145 60% 45% / 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold text-sm transition-all"
              >
                Real-Time Chat <Phone size={16} />
              </motion.a>
              <motion.a
                href="#connect"
                whileHover={{ scale: 1.05, backgroundColor: "hsl(232 25% 16%)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-semibold text-sm transition-all"
              >
                Schedule a Meeting <CalendarDays size={16} />
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex items-center gap-6"
            >
              <span className="text-sm text-muted-foreground flex items-center gap-2">
                Worked<br />With <ArrowRight size={14} />
              </span>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
                >
                  <div className="text-3xl font-bold text-foreground">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <motion.div className="relative" variants={floatingVariants} animate="animate">
              {/* Glow rings */}
              <div className="absolute -inset-8 rounded-full bg-primary/15 blur-3xl animate-pulse" />
              <div className="absolute -inset-4 rounded-full bg-accent/10 blur-2xl" />
              
              {/* Decorative orbiting dot */}
              <motion.div
                className="absolute -top-4 -right-4 w-4 h-4 rounded-full bg-accent"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "calc(50% + 60px) calc(50% + 60px)" }}
              />
              
              <img
                src={heroImage}
                alt="Muhammad Ridhoillah Zamzami"
                className="relative w-[420px] h-auto object-cover rounded-2xl border-2 border-border/30"
              />
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -right-6 top-1/3 glass-card px-4 py-3 shadow-xl"
              >
                <div className="text-xs text-muted-foreground">Experience</div>
                <div className="text-lg font-bold text-primary">8+ Years</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="absolute -left-6 bottom-1/4 glass-card px-4 py-3 shadow-xl"
              >
                <div className="text-xs text-muted-foreground">Projects</div>
                <div className="text-lg font-bold text-accent">40+ Done</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
