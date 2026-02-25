import { useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { ProductCard } from "../components/ProductCard";
import { productAPI } from "../../lib/api";
import { motion } from "framer-motion";
import { Tag, Timer, Flame, Percent } from "lucide-react";

export function Deals() {
  const [dealProducts, setDealProducts] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState(87125); // 24h 12m 05s

  useEffect(() => {
    const loadDeals = async () => {
      try {
        const allProducts = await productAPI.getAll();
        // Filter for products that have a discount greater than 0
        const discounted = allProducts.filter((p: any) => p.discount && p.discount > 0);
        setDealProducts(discounted);
      } catch (error) {
        console.error("Failed to load deals:", error);
      }
    };
    loadDeals();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          return 87125; // Reset to 24h 12m 05s
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050b14] relative text-slate-900 dark:text-white font-sans overflow-hidden transition-colors duration-300">
      {/* Dynamic Background */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center opacity-10 dark:opacity-40 pointer-events-none transition-opacity duration-300"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1605218427368-ade63dd814bd?q=80&w=2070&auto=format&fit=crop')` }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-slate-50 via-slate-50/90 to-transparent dark:from-[#050b14] dark:via-[#050b14]/90 dark:to-transparent pointer-events-none transition-colors duration-300" />

      {/* Main Glass Container */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <div className="mb-8">
          <Navbar />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-grow"
        >
          <div className="text-center mb-12 relative">
            <motion.div
               animate={{ rotate: [0, 5, -5, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 opacity-10 pointer-events-none"
            >
                <Tag className="w-64 h-64 text-red-500" />
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 relative z-10">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-red-600 dark:from-red-500 dark:via-orange-400 dark:to-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                Flash Deals
              </span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto flex items-center justify-center gap-2 text-lg">
              <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
              Limited time offers. Grab them before they're gone.
              <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
             <div className="bg-white/60 dark:bg-red-900/10 backdrop-blur-md border border-red-200 dark:border-red-500/30 rounded-xl p-4 flex items-center gap-4">
                <div className="p-3 bg-red-100 dark:bg-red-500/20 rounded-lg text-red-600 dark:text-red-400">
                    <Percent className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Max Discount</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white">Up to 25% OFF</p>
                </div>
             </div>

             <div className="bg-white/60 dark:bg-orange-900/10 backdrop-blur-md border border-orange-200 dark:border-orange-500/30 rounded-xl p-4 flex items-center gap-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-500/20 rounded-lg text-orange-600 dark:text-orange-400">
                    <Timer className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Time Remaining</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{formatTime(timeLeft)}</p>
                </div>
             </div>

             <div className="bg-white/60 dark:bg-cyan-900/10 backdrop-blur-md border border-cyan-200 dark:border-cyan-500/30 rounded-xl p-4 flex items-center gap-4">
                <div className="p-3 bg-cyan-100 dark:bg-cyan-500/20 rounded-lg text-cyan-600 dark:text-cyan-400">
                    <Tag className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Items on Sale</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white">{dealProducts.length} Items</p>
                </div>
             </div>
          </div>

          {/* Deals Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dealProducts.length > 0 ? (
              dealProducts.map((product, i) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-2xl text-slate-500 dark:text-slate-400">No active signals detected. Check back later.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
