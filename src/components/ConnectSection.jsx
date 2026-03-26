import { motion } from "framer-motion";
import { Mail, MapPin, Send, Phone, Clock, ArrowRight } from "lucide-react";

const contactInfo = [
  { icon: <Mail size={22} />, title: "Email Me", value: "ridho@gmail.com", color: "primary" },
  { icon: <MapPin size={22} />, title: "Location", value: "Indonesia", color: "accent" },
  { icon: <Phone size={22} />, title: "Phone", value: "+62 xxx xxxx xxxx", color: "primary" },
  { icon: <Clock size={22} />, title: "Availability", value: "Mon - Fri, 9AM - 6PM", color: "accent" },
];

const ConnectSection = () => {
  return (
    <section id="connect" className="py-28 bg-card/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px] pointer-events-none" />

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
            Get In Touch
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Have a project in mind? Let's work together to create something amazing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass-card p-5 group hover:border-primary/50 transition-all duration-300"
              >
                <div className={`w-11 h-11 rounded-lg ${item.color === "accent" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-xs">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.target;
              const name = form.elements.name.value;
              const email = form.elements.email.value;
              const subject = form.elements.subject.value;
              const message = form.elements.message.value;
              const mailtoUrl = `mailto:ridho@gmail.com?subject=${encodeURIComponent(subject || 'Project Inquiry')}&body=${encodeURIComponent(`Hi Ridho,\n\nNama: ${name}\nEmail: ${email}\n\n${message}`)}`;
              window.location.href = mailtoUrl;
            }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-2">Your Name</label>
                <input
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/80 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground mb-2">Your Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/80 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-2">Subject</label>
              <input
                name="subject"
                type="text"
                placeholder="Project Inquiry"
                className="w-full px-4 py-3 rounded-lg bg-secondary/80 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-2">Your Message</label>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-lg bg-secondary/80 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 resize-none transition-all"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px hsl(250 80% 65% / 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm transition-all"
            >
              Send Message <Send size={16} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ConnectSection;
