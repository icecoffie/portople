import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="py-10 border-t border-border/30 bg-background relative">
    <div className="container">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground">
          © 2026 Muhammad Ridhoillah Zamzami. All rights reserved.
        </div>
        <motion.a
          href="#home"
          whileHover={{ y: -3, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
        >
          <ArrowUp size={18} />
        </motion.a>
      </div>
    </div>
  </footer>
);

export default Footer;
