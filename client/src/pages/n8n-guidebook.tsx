import { motion } from "framer-motion";
import { ChevronRight, Terminal, Workflow, BookOpen, Share2, Shield, Zap } from "lucide-react";
import { Link } from "wouter";
// Placeholder for the image being generated - I'll import it in the next step or use a generic one if generation fails, 
// but for now I will assume it will be available at this path after generation.
// Actually, since I can't know the filename beforehand easily without the tool output, 
// I will use the Home hero bg temporarily and then update it, or better, 
// I will use a solid color/gradient fallback until I get the image path.
// Wait, I can't easily update it in the same turn if I don't know the path.
// I'll use the existing home hero background for now and update it in the next turn if needed, 
// or simpler: I'll use a CSS gradient for the hero if the image isn't ready.
// Let's use the existing background from Home for consistency for now.
import heroBg from "@assets/generated_images/abstract_n8n_workflow_nodes_connecting_in_a_dark_digital_void.png";

export default function N8nGuidebook() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Background with Overlay */}
      <div className="fixed inset-0 z-0">
         <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center border-b border-white/5 bg-background/20 backdrop-blur-sm">
        <Link href="/">
          <a className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/20 rotate-45 rounded-sm backdrop-blur-md border border-primary/30 group-hover:border-primary/50 transition-colors" />
              <Terminal className="w-5 h-5 text-primary relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight leading-none group-hover:text-primary transition-colors">
                deployed.engineer
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Guidebook Edition
              </span>
            </div>
          </a>
        </Link>

        <div className="flex items-center gap-4">
             <Link href="/">
                <a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Back to Home</a>
             </Link>
        </div>
      </nav>

      {/* Header */}
      <header className="relative z-10 pt-20 pb-16 px-6 md:px-12 max-w-7xl mx-auto border-b border-white/5">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6 text-[#FF6D5A]">
            <Workflow className="w-6 h-6" />
            <span className="font-mono text-sm uppercase tracking-widest font-bold">The n8n Protocol</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
            The Missing Manual for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6D5A] to-[#FF9D8F]">Enterprise Automation</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Scalable patterns, error handling strategies, and architectural blueprints for 
            mission-critical n8n deployments.
          </motion.p>
        </motion.div>
      </header>

      {/* Content Grid */}
      <main className="relative z-10 px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Guide Card 1 */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group p-8 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF6D5A]/30 transition-all hover:bg-white/[0.07]"
            >
                <div className="w-12 h-12 rounded-lg bg-[#FF6D5A]/10 flex items-center justify-center mb-6 group-hover:bg-[#FF6D5A]/20 transition-colors">
                    <Shield className="w-6 h-6 text-[#FF6D5A]" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">Bulletproof Error Handling</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    Moving beyond "Stop on Error". Implementing global error workflows, retry strategies, and dead-letter queues in n8n.
                </p>
                <div className="flex items-center text-sm font-medium text-[#FF6D5A]">
                    <span className="mr-2">Read Chapter</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </motion.div>

            {/* Guide Card 2 */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group p-8 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF6D5A]/30 transition-all hover:bg-white/[0.07]"
            >
                <div className="w-12 h-12 rounded-lg bg-[#FF6D5A]/10 flex items-center justify-center mb-6 group-hover:bg-[#FF6D5A]/20 transition-colors">
                    <Zap className="w-6 h-6 text-[#FF6D5A]" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">High-Volume Patterns</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    Optimizing for throughput. SplitInBatches vs Code nodes, memory management, and execution modes explained.
                </p>
                <div className="flex items-center text-sm font-medium text-[#FF6D5A]">
                    <span className="mr-2">Read Chapter</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </motion.div>

            {/* Guide Card 3 */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="group p-8 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF6D5A]/30 transition-all hover:bg-white/[0.07]"
            >
                <div className="w-12 h-12 rounded-lg bg-[#FF6D5A]/10 flex items-center justify-center mb-6 group-hover:bg-[#FF6D5A]/20 transition-colors">
                    <Share2 className="w-6 h-6 text-[#FF6D5A]" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">Modular Architecture</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    Building reusable sub-workflows. Strategies for keeping your main workflows clean and maintainable.
                </p>
                <div className="flex items-center text-sm font-medium text-[#FF6D5A]">
                    <span className="mr-2">Read Chapter</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </motion.div>
        </div>

        {/* Newsletter / CTA */}
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20 p-8 md:p-12 rounded-2xl bg-gradient-to-r from-white/5 to-transparent border border-white/10 relative overflow-hidden"
        >
             <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                <BookOpen className="w-64 h-64 text-white transform rotate-12" />
            </div>

            <div className="relative z-10 max-w-2xl">
                <h2 className="font-display font-bold text-2xl md:text-3xl mb-4">Master the Stack</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                    This guidebook is constantly evolving. Subscribe to get notified when new patterns and blueprints are released.
                </p>
                
                <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                    <input 
                        type="email" 
                        placeholder="engineer@company.com" 
                        className="bg-black/40 border border-white/10 rounded px-4 py-3 min-w-[300px] text-white focus:outline-none focus:border-[#FF6D5A] transition-colors"
                    />
                    <button className="bg-[#FF6D5A] text-white font-bold px-6 py-3 rounded hover:bg-[#FF6D5A]/90 transition-colors">
                        Get Updates
                    </button>
                </form>
            </div>
        </motion.div>
      </main>

       {/* Footer */}
       <footer className="border-t border-white/5 py-12 px-6 md:px-12 text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} Deployed.engineer. All rights reserved.</p>
       </footer>
    </div>
  );
}
