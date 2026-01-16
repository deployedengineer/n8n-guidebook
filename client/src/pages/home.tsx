import { motion } from "framer-motion";
import { ChevronRight, Terminal, Brain, Rocket, Target, Code, Layers, Database, Workflow, Command } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_digital_ecosystem_combining_workflow_nodes,_data_grids,_and_code_textures.png";

import { Link } from "wouter";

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
      <nav className="relative z-10 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center border-b border-white/5 bg-background/20 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 rotate-45 rounded-sm backdrop-blur-md border border-primary/30" />
            <Terminal className="w-5 h-5 text-primary relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none">
              Forward.Deployed.Engineer
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            </span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground"
        >
          {/* <a href="#" className="hover:text-primary transition-colors">Services</a> */}
          <Link href="/n8n-guidebook">
             <a className="hover:text-primary transition-colors">n8n Enablement Guidebook</a>
          </Link>
          {/* <a href="#" className="hover:text-primary transition-colors">Stack</a> */}
          <a href="mailto:hello@deployed.engineer" className="text-primary hover:text-primary/80 transition-colors">Contact</a>
        </motion.div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col justify-center min-h-[80vh] px-6 md:px-12 max-w-7xl mx-auto py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Status Pill */}
          {/*
          <motion.div variants={itemVariants} className="mb-8"> 
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono tracking-widest uppercase backdrop-blur-sm shadow-[0_0_10px_-3px_var(--color-primary)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Systems Functional
            </span>
          </motion.div>
      */}
          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50"
          >       Transforming <br/>     <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Vision to Value.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-foreground font-dark max-w-3xl mb-12 leading-relaxed"
          >
            In the AI age, enablement, training and deployment excellence is the difference between promise and profit.
          </motion.p>

          {/* Services Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
          >
             {/* Service 1: Training */}
            <div className="flex flex-col gap-3 p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all hover:border-primary/30 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <Brain className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg group-hover:text-primary transition-colors">Training</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Upskilling your team on the latest AI stacks and workflows.</p>
            </div>

            {/* Service 2: Centre of Excellence */}
            <div className="flex flex-col gap-3 p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all hover:border-secondary/30 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-colors shrink-0">
                  <Target className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-lg group-hover:text-secondary transition-colors">CoE</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Defining best practices and governance for sustainable growth.</p>
            </div>

            {/* Service 3: Enablement */}
            <a href="#/n8n-guidebook">
              <span className="flex flex-col gap-3 p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all hover:border-accent/30 group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors shrink-0">
                    <Rocket className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-lg group-hover:text-accent transition-colors">Enablement</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">Unblocking deployment and accelerating value delivery. <span className="text-accent text-xs uppercase tracking-wider ml-1">n8n Enablement Guide →</span></p>
              </span>
            </a>

             {/* Service 4: Hackathons */}
            <div className="flex flex-col gap-3 p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all hover:border-white/30 group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
                  <Code className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg group-hover:text-white transition-colors">Hackathons</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Rapid prototyping events to solve real business problems.</p>
            </div>
          </motion.div>

          {/* Chosen Stack Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-mono">Our Stack of Choice</h3>
            <div className="flex flex-wrap gap-4 md:gap-8 items-center opacity-80">
              <div className="flex items-center gap-2 group">
                <Workflow className="w-5 h-5 text-[#FF6D5A] group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold text-lg">n8n</span>
              </div>
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <div className="flex items-center gap-2 group">
                <Database className="w-5 h-5 text-[#3ECF8E] group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold text-lg">Supabase</span>
              </div>
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <div className="flex items-center gap-2 group">
                <Command className="w-5 h-5 text-[#F26207] group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold text-lg">Replit</span>
              </div>
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <div className="flex items-center gap-2 group">
                <Layers className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold text-lg">OpenWebUI</span>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          {/* <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a 
              href="mailto:hello@deployed.engineer" 
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-none clip-path-slant hover:bg-primary/90 transition-all duration-300 overflow-hidden"
              style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 0% 100%)" }}
            >
              <span className="relative z-10">Initialize Contact</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>

            <a href="#/n8n-guidebook" 
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-white/20 text-foreground font-bold text-lg rounded-none clip-path-slant hover:bg-white/5 hover:border-accent transition-all duration-300 overflow-hidden"
                style={{ clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0% 100%)" }}
              >
                <span className="relative z-10 group-hover:text-accent transition-colors">Open Guidebook</span>
                <Rocket className="w-5 h-5 relative z-10 group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </a>
          </motion.div>*/}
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
