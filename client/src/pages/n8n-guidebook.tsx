import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Terminal, ChevronRight, X, ExternalLink, Search, Filter, Signal, Shield, Activity, DollarSign, BookOpen, Settings, Users, Info, HelpCircle, Rocket, CheckCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useHashSearch } from "@/hooks/use-hash-search";
import { useState, useMemo, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cards, CATEGORIES, THEMES, Card } from "@/data/cards";
import heroBg from "@assets/generated_images/abstract_n8n_workflow_nodes_connecting_in_a_dark_digital_void.png";

// Helper to slugify text
const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Scroll Section Component
const ScrollSection = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="mb-12 md:mb-20 last:mb-0"
    >
      {children}
    </motion.div>
  );
};

export default function N8nGuidebook() {
  const [location, setLocation] = useLocation();
  const search = useHashSearch();
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Sync URL with selected card
  useEffect(() => {
    const params = new URLSearchParams(search);
    const cardSlug = params.get("card");
    
    if (cardSlug) {
      // Find card by slugified title OR id (backward compatibility)
      const card = cards.find(c => toSlug(c.title) === cardSlug || c.id === cardSlug);
      if (card) setSelectedCard(card);
    } else {
      setSelectedCard(null);
    }
  }, [search]);

  const handleCardSelect = (card: Card) => {
    const params = new URLSearchParams(search);
    params.set("card", toSlug(card.title));
    setLocation(`${location}?${params.toString()}`);
  };

  const handleCloseModal = () => {
    const params = new URLSearchParams(search);
    params.delete("card");
    setLocation(`${location}?${params.toString()}`);
  };

  const filteredCards = useMemo(() => {
    return cards.filter(card => {
      const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          card.notes.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === "all" || card.themes.includes(activeFilter) || card.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  // Helper to get cards for a specific cell (category + theme)
  const getCardsForCell = (category: string, theme: string) => {
    return filteredCards.filter(card => 
      card.category === category && card.themes.includes(theme)
    );
  };

  return (
    <div className="min-h-screen bg-[#0B111E] text-[#E0E0E0] overflow-hidden font-sans selection:bg-[#00E6FF] selection:text-[#0B111E]" ref={containerRef}>
      {/* Background with Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B111E] via-[#0B111E]/95 to-[#0B111E]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center border-b border-white/5 bg-[#0B111E]/80 backdrop-blur-sm">
        <Link href="/">
          <a className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-[#00E6FF]/10 rotate-45 rounded-sm backdrop-blur-md border border-[#00E6FF]/30 group-hover:border-[#00E6FF]/50 transition-colors" />
              <Terminal className="w-5 h-5 text-[#00E6FF] relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight leading-none text-white group-hover:text-[#00E6FF] transition-colors">
                Forward.Deployed.Engineer
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#00E6FF]/70">
                [RESOURCES] n8n Enablement Guidebook
              </span>
            </div>
          </a>
        </Link>

        <div className="flex items-center gap-4">
             <Link href="/">
                <a className="text-sm font-medium text-gray-400 hover:text-[#00E6FF] transition-colors">⬅ Home</a>
             </Link>
            <a href="mailto:hello@deployed.engineer" className="text-primary hover:text-primary/80 transition-colors">Contact</a>
        </div>
      </nav>

      {/* Header */}
      <header className="relative z-10 pt-32 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight text-white sticky top-24 md:top-28 z-40 py-6 bg-[#0B111E]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl -mx-6 px-6 md:-mx-12 md:px-12 w-[calc(100%+3rem)] md:w-[calc(100%+6rem)]"
          >
            n8n Enablement <span className="text-[#00E6FF]">Guidebook</span>
          </motion.h1>

          <div className="space-y-12 md:space-y-24 py-8 md:py-12">
            
            {/* Section 1: Intro */}
            <ScrollSection>
              <div className="prose prose-invert prose-lg max-w-3xl">
                <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
                  <span className="text-white font-medium">Enablement professionals don't need another manual</span>. They need battle-tested solutions from someone who's deployed n8n in the trenches.
                </p>
                <div className="pl-6 border-l-2 border-[#00E6FF]/30 mt-6 italic text-gray-400">
                  <p>
                    I have spent years leading post-sales at n8n. This guidebook is a distillation of the solutions and strategies that have enabled my enterprise customers - hundreds of them - to deploy n8n at scale in their organizations.
                  </p>
                </div>
              </div>
            </ScrollSection>

            {/* Section 2: Three Questions */}
            <ScrollSection delay={0.1}>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-sm font-mono text-[#00E6FF]">?</span>
                Three Questions
              </h2>
              
              <div className="mb-8 text-gray-400 text-lg leading-relaxed max-w-2xl">
                Ask yourself these three questions before rolling out n8n across yoru entire organization to de-risk your rollout becoming shelfware.
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="mb-4 w-12 h-12 rounded-lg bg-[#F43F5E]/10 flex items-center justify-center border border-[#F43F5E]/20 group-hover:border-[#F43F5E]/50">
                    <Shield className="w-6 h-6 text-[#F43F5E]" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-lg text-white">Security</h3>
                  </div>
                  <p className="text-white-700 text-sm font-medium leading-relaxed">
                    Keep your n8n instances and their data secure.
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="ml-1 text-gray-500 hover:text-[#00E6FF] transition-colors inline-flex items-center align-baseline shrink-0" data-testid="tooltip-security-info">
                            <HelpCircle className="w-3.5 h-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs bg-[#1A1A1A] border-white/10 text-white p-3 shadow-xl z-[100]">
                          <p className="text-sm leading-relaxed">How do I prevent credential leaks, unauthorized access, and the inevitable "someone hardcoded the API key" disaster?</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </p>
                </div>

                <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="mb-4 w-12 h-12 rounded-lg bg-[#D946EF]/10 flex items-center justify-center border border-[#D946EF]/20 group-hover:border-[#D946EF]/50">
                    <Activity className="w-6 h-6 text-[#D946EF]" />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2">Reliability</h3>
                  <p className="text-white-700 text-sm font-medium leading-relaxed">
                    Make n8n available all the time your colleagues need it.
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button className="ml-1 text-gray-500 hover:text-[#00E6FF] transition-colors inline-flex items-center align-baseline shrink-0" data-testid="tooltip-security-info">
                              <HelpCircle className="w-3.5 h-3.5" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs bg-[#1A1A1A] border-white/10 text-white p-3 shadow-xl z-[100]">
                            <p className="text-sm leading-relaxed">How do I prevent workflows from crashing production at 2 AM—and stop users from building the infinite loop that takes down the entire instance?</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                  </p>
                </div>

                <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="mb-4 w-12 h-12 rounded-lg bg-[#10B981]/10 flex items-center justify-center border border-[#10B981]/20 group-hover:border-[#10B981]/50">
                    <DollarSign className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2">Cost Control</h3>
                  <p className="text-white-700 text-sm font-medium leading-relaxed">
                    Ensure that the quota we have bought delivers value to our organization.
                      <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button className="ml-1 text-gray-500 hover:text-[#00E6FF] transition-colors inline-flex items-center align-baseline shrink-0" data-testid="tooltip-security-info">
                                <HelpCircle className="w-3.5 h-3.5" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs bg-[#1A1A1A] border-white/10 text-white p-3 shadow-xl z-[100]">
                              <p className="text-sm leading-relaxed">How do I ensure our $500K n8n deployment doesn't turn into 200 abandoned workflows that save zero hours?</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                  </p>
                </div>
              </div>
            </ScrollSection>

            {/* Section 3: The Answer */}
            <ScrollSection delay={0.1}>
              <div className="relative pl-8 md:pl-12 py-2">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-[#F59E0B] rounded-full opacity-50" />
                <h3 className="font-display text-2xl font-bold text-white mb-6">Three Levers That Drive Enterprise Automation Success</h3>
                <ul className="space-y-6">
                  <li className="flex gap-4 items-start">
                    <div className="mt-1 min-w-5 h-5 rounded-full bg-[#3B82F6]/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                    </div>
                    <div>
                      <strong className="text-white block mb-1">Set Policies & Adopt Best Practice</strong>
                      <span className="text-gray-400">The non-negotiables you commit to. Not bureaucracy — lean guardrails that secure your deployment.</span>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <div className="mt-1 min-w-5 h-5 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                    </div>
                    <div>
                      <strong className="text-white block mb-1">Technical Set Up & Config</strong>
                      <span className="text-gray-400">Configure technical limits that prevent disasters before they happen. Sleep better as a result.</span>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <div className="mt-1 min-w-5 h-5 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    </div>
                    <div>
                      <strong className="text-white block mb-1">User Education</strong>
                      <span className="text-gray-400">Turn end users into allies who build maintainable workflows; not liabilities who create technical debt you inherit six months later.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </ScrollSection>

            {/* Section 4: Guidebook Intro */}
            <ScrollSection delay={0.1}>
              <div className="bg-gradient-to-r from-white/5 to-transparent p-6 md:p-8 rounded-2xl border border-white/10">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <BookOpen className="w-10 h-10 text-[#00E6FF] shrink-0" />
                  <div className="space-y-4">
                    <p className="text-lg text-gray-300 leading-relaxed">
                        This guidebook organizes deployment patterns into a decision matrix. Find exactly what you need based on your technical challenge and organizational environment.
                    </p>
                    <p className="text-sm text-gray-500">
                      <span className="text-[#00E6FF]">Pro Tip:</span> Use the search bar to find specific guidelines fast. Try "credential," "webhook", or "monitor" to surface relevant patterns across policy, technical enforcement, and user education.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollSection>

          </div>

          {/* Controls */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10"
          >
            <div className="flex items-center gap-2 bg-black/30 rounded-lg px-3 py-2 border border-white/10 w-full md:w-auto min-w-[300px]">
                <Search className="w-4 h-4 text-gray-500" />
                <input 
                    type="text" 
                    placeholder="Search cards..." 
                    className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-600 text-white"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="flex flex-wrap gap-2">
                <button 
                    onClick={() => setActiveFilter('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${activeFilter === 'all' ? 'bg-[#00E6FF]/20 border-[#00E6FF] text-[#00E6FF]' : 'bg-transparent border-white/20 text-gray-400 hover:border-white/40'}`}
                >
                    All
                </button>
                {THEMES.map(theme => (
                     <button 
                     key={theme}
                     onClick={() => setActiveFilter(theme)}
                     className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${activeFilter === theme ? 'bg-[#00E6FF]/20 border-[#00E6FF] text-[#00E6FF]' : 'bg-transparent border-white/20 text-gray-400 hover:border-white/40'}`}
                 >
                     {theme}
                 </button>
                ))}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Matrix Grid */}
      <main className="relative z-10 px-6 md:px-12 pb-20 max-w-[1600px] mx-auto overflow-x-auto">
        <div className="min-w-[1000px]">
            {/* Table Header */}
            <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-4 mb-4">
                <div className="p-4"></div> {/* Empty corner */}
                {CATEGORIES.map(category => {
                    const categoryColor = {
                        'Policies & Best Practice': '#3B82F6', // Blue
                        'Technical Enforcement': '#8B5CF6',    // Violet
                        'User Education': '#F59E0B'            // Amber
                    }[category] || '#00E6FF';

                    return (
                        <div key={category} className="p-4 border-t-2 bg-white/5 rounded-t-lg" style={{ borderColor: categoryColor, backgroundColor: `${categoryColor}10` }}>
                            <h3 className="font-mono text-sm font-bold uppercase tracking-widest" style={{ color: categoryColor }}>{category}</h3>
                        </div>
                    );
                })}
            </div>

            {/* Table Rows */}
            {THEMES.map(theme => {
                const themeColor = {
                    'Security': '#F43F5E',      // Rose/Red
                    'Reliability': '#D946EF',   // Fuchsia
                    'Cost Control': '#10B981'   // Emerald
                }[theme] || '#00E6FF';
                
                return (
                <div key={theme} className="grid grid-cols-[100px_1fr_1fr_1fr] gap-4 mb-4 border-b border-white/5 pb-4 last:border-0">
                    {/* Row Header */}
                    <div className="p-4 flex items-center justify-center relative">
                        <div 
                            className="absolute inset-y-0 left-0 w-1 rounded-r-full opacity-50"
                            style={{ backgroundColor: themeColor }}
                        ></div>
                        <h3 
                            className="font-display font-bold text-lg transform -rotate-90 whitespace-nowrap tracking-wider"
                            style={{ color: themeColor }}
                        >
                            {theme}
                        </h3>
                    </div>

                    {/* Cells */}
                    {CATEGORIES.map(category => {
                        const cellCards = getCardsForCell(category, theme);
                        const categoryColor = {
                            'Policies & Best Practice': '#3B82F6', // Blue
                            'Technical Enforcement': '#8B5CF6',    // Violet
                            'User Education': '#F59E0B'            // Amber
                        }[category] || '#00E6FF';

                        return (
                            <div key={`${theme}-${category}`} className="p-4 bg-white/5 rounded-lg border border-white/5 min-h-[150px] flex flex-col gap-3">
                                {cellCards.map(card => (
                                    <motion.button
                                        key={card.id}
                                        whileHover={{ y: -2, scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleCardSelect(card)}
                                        className="w-full text-left p-4 border border-white/10 rounded transition-all group relative"
                                        style={{ 
                                            backgroundColor: `${categoryColor}10`, // 6% opacity (approx)
                                            borderColor: `${categoryColor}30`
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = categoryColor;
                                            e.currentTarget.style.boxShadow = `0 4px 12px ${categoryColor}25`;
                                            e.currentTarget.style.backgroundColor = `${categoryColor}20`;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = `${categoryColor}30`;
                                            e.currentTarget.style.boxShadow = 'none';
                                            e.currentTarget.style.backgroundColor = `${categoryColor}10`;
                                        }}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-medium text-sm text-gray-200 group-hover:text-white leading-snug flex-1 pr-2">{card.title}</h4>
                                        </div>
                                    </motion.button>
                                ))}
                                {cellCards.length === 0 && (
                                    <div className="h-full flex items-center justify-center opacity-20">
                                        <span className="text-2xl text-white/20">•</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )})}
        </div>
      </main>

      {/* CTA Section */}
      <section className="relative z-10 px-6 md:px-12 pb-24 pt-12 max-w-7xl mx-auto border-t border-white/5">
        <ScrollSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              You Have the Playbook. Now Deploy It.
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              This guidebook gives you the patterns. Implementation depends on your pace:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* DIY */}
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#00E6FF]/30 transition-all group flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#00E6FF]/10 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Users className="w-6 h-6 text-[#00E6FF]" />
                </div>
                <h3 className="text-xl font-bold text-white">DIY with Support</h3>
              </div>
              <p className="text-sm font-medium text-gray-400 mb-8 uppercase tracking-wider flex-grow">
                Best for: Teams with 1+ technical resources, no urgent timeline
              </p>
              <div className="space-y-3">
                <a href="#" className="block w-full py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-center text-sm font-medium text-white transition-colors border border-white/5 hover:border-[#00E6FF]/30">
                  Download templates
                </a>
                <a href="#" className="block w-full py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-center text-sm font-medium text-white transition-colors border border-white/5 hover:border-[#00E6FF]/30">
                  Join Slack community
                </a>
              </div>
            </div>

            {/* Guided Pilot */}
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#8B5CF6]/30 transition-all group relative overflow-hidden flex flex-col">
              {/* <div className="absolute top-0 right-0 p-3 bg-[#8B5CF6]/20 rounded-bl-xl border-l border-b border-[#8B5CF6]/20">
                 <CheckCircle className="w-4 h-4 text-[#8B5CF6]" />
              </div> */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#8B5CF6]/10 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Search className="w-6 h-6 text-[#8B5CF6]" />
                </div>
                <h3 className="text-xl font-bold text-white">Guided Pilot Review</h3>
              </div>
              <p className="text-sm font-medium text-gray-400 mb-8 uppercase tracking-wider flex-grow">
                Best for: Evaluating build vs. buy, need expert validation
              </p>
              <div className="mt-auto">
                <a href="#" className="block w-full py-3 px-4 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-center text-sm font-bold text-white transition-colors shadow-lg shadow-[#8B5CF6]/25">
                  Book 30-minute review call
                </a>
              </div>
            </div>

             {/* Done-With-You */}
             <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#F59E0B]/30 transition-all group flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Rocket className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <h3 className="text-xl font-bold text-white">Done-With-You Implementation</h3>
              </div>
              <p className="text-sm font-medium text-gray-400 mb-8 uppercase tracking-wider flex-grow">
                Best for: Must ship in &lt;60 days, need embedded expertise
              </p>
              <div className="mt-auto">
                <a href="#" className="block w-full py-3 px-4 rounded-lg border border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B] hover:text-white text-center text-sm font-bold transition-all">
                  Explore engagement
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
             <p className="text-lg text-gray-300 font-medium italic">
               "The automation debt compounds daily. Your competitors aren't waiting."
             </p>
          </div>
        </ScrollSection>
      </section>

      {/* Card Details Modal */}
      <Dialog open={!!selectedCard} onOpenChange={(open) => !open && handleCloseModal()}>
        <DialogContent className="max-w-2xl bg-[#1A1A1A] border border-white/10 text-gray-200 p-0 overflow-hidden">
            {selectedCard && (
                <>
                    <DialogHeader className="p-6 bg-gradient-to-r from-[#00E6FF]/10 to-transparent border-b border-white/10">
                        <DialogTitle className="font-display text-2xl font-bold text-white mb-2 flex items-center justify-between">
                            {selectedCard.title}
                            {selectedCard.level && (
                                <span className={`text-xs px-2 py-1 rounded font-mono uppercase tracking-wider ml-4 ${
                                    selectedCard.level === 'Basic' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                                    selectedCard.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                                    'bg-red-500/20 text-red-400 border border-red-500/30'
                                }`}>
                                    {selectedCard.level}
                                </span>
                            )}
                        </DialogTitle>
                        <DialogDescription className="flex gap-2 flex-wrap">
                            <span className="bg-[#00E6FF]/20 text-[#00E6FF] text-xs px-2 py-1 rounded font-mono uppercase tracking-wide">
                                {selectedCard.category}
                            </span>
                            {selectedCard.themes.map(theme => (
                                <span key={theme} className="bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30 text-xs px-2 py-1 rounded font-mono uppercase tracking-wide">
                                    {theme}
                                </span>
                            ))}
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="p-6 max-h-[70vh] overflow-y-auto">
                        <div className="prose prose-invert prose-sm max-w-none prose-headings:font-display prose-headings:text-white prose-a:text-[#00E6FF] prose-code:text-[#00E6FF] prose-code:bg-[#00E6FF]/10 prose-code:px-1 prose-code:rounded">
                            <ReactMarkdown>{selectedCard.notes}</ReactMarkdown>
                        </div>

                        {selectedCard.links && selectedCard.links.length > 0 && (
                            <div className="mt-8 pt-6 border-t border-white/10">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
                                    <ExternalLink className="w-4 h-4" /> Resources
                                </h3>
                                <div className="grid gap-3">
                                    {selectedCard.links.map((link, i) => (
                                        <a 
                                            key={i} 
                                            href={link.url} 
                                            target="_blank" 
                                            rel="noreferrer"
                                            className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded hover:bg-white/10 hover:border-[#00E6FF]/30 transition-all group"
                                        >
                                            <span className="text-sm font-medium text-gray-300 group-hover:text-white">{link.text}</span>
                                            <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-[#00E6FF] transition-colors" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
