import { motion } from "framer-motion";
import { ChevronRight, Terminal, Brain, Rocket, Target, Code } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_dark_geometric_network_with_glowing_blue_lines.png";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Background with Overlay */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
      </div>

      {/* Navigation / Logo */}
      <nav className="relative z-10 p-6 md:p-12 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-primary/20 border border-primary/50 rounded flex items-center justify-center">
            <Terminal className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            deployed.engineer
          </span>
        </motion.div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col justify-center min-h-[80vh] px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Status Pill */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono tracking-widest uppercase backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              System Online
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50"
          >
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">the Future.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mb-12 leading-relaxed"
          >
            We embed elite Forward Deployed Engineers to deliver training, enablement, and hackathons—establishing your Best Practice Centre of Excellence.
          </motion.p>

          {/* Services Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 max-w-3xl"
          >
             {/* Service 1: Training */}
            <div className="flex gap-4 p-4 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="mt-1">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-1">Training</h3>
                <p className="text-sm text-muted-foreground">Upskilling your team on the latest AI stacks and workflows.</p>
              </div>
            </div>

            {/* Service 2: Centre of Excellence */}
            <div className="flex gap-4 p-4 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="mt-1">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-1">Centre of Excellence</h3>
                <p className="text-sm text-muted-foreground">Defining best practices and governance for sustainable growth.</p>
              </div>
            </div>

            {/* Service 3: Enablement */}
            <div className="flex gap-4 p-4 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="mt-1">
                <Rocket className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-1">Enablement</h3>
                <p className="text-sm text-muted-foreground">Unblocking deployment and accelerating value delivery.</p>
              </div>
            </div>

             {/* Service 4: Hackathons */}
            <div className="flex gap-4 p-4 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="mt-1">
                <Code className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-1">Hackathons</h3>
                <p className="text-sm text-muted-foreground">Rapid prototyping events to solve real business problems.</p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <a 
              href="mailto:hello@deployed.engineer" 
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-none clip-path-slant hover:bg-primary/90 transition-all duration-300 overflow-hidden"
              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 0% 100%)" }}
            >
              <span className="relative z-10">Initialize Contact</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
          </motion.div>
        </motion.div>
      </main>

      {/* Decorative Elements */}
      <div className="fixed bottom-0 right-0 p-12 opacity-20 pointer-events-none">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-2 h-12 bg-primary/50" style={{ height: `${Math.random() * 40 + 20}px` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
