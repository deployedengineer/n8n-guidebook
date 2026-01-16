import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ChevronRight, X, ExternalLink, Search, Filter, Signal } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useHashSearch } from "@/hooks/use-hash-search";
import { useState, useMemo, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cards, CATEGORIES, THEMES, Card } from "@/data/cards";
import heroBg from "@assets/generated_images/abstract_n8n_workflow_nodes_connecting_in_a_dark_digital_void.png";

// Helper to slugify text
const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function N8nGuidebook() {
  const [location, setLocation] = useLocation();
  const search = useHashSearch();
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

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
    <div className="min-h-screen bg-[#0B111E] text-[#E0E0E0] overflow-hidden font-sans selection:bg-[#00E6FF] selection:text-[#0B111E]">
      {/* Background with Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B111E] via-[#0B111E]/95 to-[#0B111E]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center border-b border-white/5 bg-[#0B111E]/80 backdrop-blur-sm">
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
                [RESOURCES]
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
      <header className="relative z-10 pt-16 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight text-white"
          >
            n8n Enablement <span className="text-[#00E6FF]">Guidebook</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl leading-relaxed mb-8"
          >
            Practical guidance distilled from years of leading post-sales and enablement for enterprise customers at n8n.
          </motion.p>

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
