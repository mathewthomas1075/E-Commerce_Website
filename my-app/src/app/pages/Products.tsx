import { useState, useEffect } from "react";
import { Fingerprint, Search, Filter, User } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { Navbar } from "../components/Navbar";
import { AIChatWidget } from "../components/AIChatWidget";
import { ProductFilters } from "../components/ProductFilters";
import { productAPI } from "../../lib/api";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

export function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { user, isAuthenticated } = useAuth();
  
  // Filter States
  const [priceRange, setPriceRange] = useState<number[]>([0, 2000]);
  const [sortBy, setSortBy] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productAPI.getAll();
        setProducts(data);
        
        // Calculate max price dynamically
        if (data.length > 0) {
          const highestPrice = Math.max(...data.map((p: any) => p.price));
          setMaxPrice(Math.ceil(highestPrice / 100) * 100);
          setPriceRange([0, Math.ceil(highestPrice / 100) * 100]);
        }
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    };
    loadProducts();
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category))];
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    
    // Price Filter
    const finalPrice = product.discount 
      ? product.price * (1 - product.discount / 100) 
      : product.price;
    const matchesPrice = finalPrice >= priceRange[0] && finalPrice <= priceRange[1];

    // Stock Filter
    const matchesStock = inStockOnly ? product.stock > 0 : true;

    return matchesSearch && matchesCategory && matchesPrice && matchesStock;
  }).sort((a, b) => {
    // Sorting Logic
    const getPrice = (p: any) => p.discount ? p.price * (1 - p.discount / 100) : p.price;

    switch (sortBy) {
      case 'price-low':
        return getPrice(a) - getPrice(b);
      case 'price-high':
        return getPrice(b) - getPrice(a);
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      default: // featured
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050b14] relative text-slate-900 dark:text-white font-sans overflow-hidden transition-colors duration-300">
      {/* Dynamic Background - Day Mode */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center opacity-70 dark:opacity-0 pointer-events-none transition-opacity duration-700 ease-in-out"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1548451001-96246cdc7338?q=80&w=2070&auto=format&fit=crop')` }}
      />
      {/* Dynamic Background - Night Mode */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center opacity-0 dark:opacity-40 pointer-events-none transition-opacity duration-700 ease-in-out"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1758404196311-70c62a445e9c?q=80&w=2070&auto=format&fit=crop')` }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-slate-50/90 via-slate-50/20 to-transparent dark:from-[#050b14]/90 dark:via-[#050b14]/50 dark:to-transparent pointer-events-none transition-colors duration-300 backdrop-blur-[1px]" />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-400/10 via-transparent to-transparent opacity-50 pointer-events-none mix-blend-screen" />

      {/* Main Glass Container */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        {/* Top Navbar Area - Integrated into Glass Effect */}
        <div className="mb-8">
          <Navbar />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
          {/* Left Sidebar - Glassmorphic Widgets */}
          <div className="lg:col-span-3 space-y-6 hidden lg:block">
            {/* Login Widget */}
            {!isAuthenticated ? (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-cyan-500/30 rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden group hover:border-cyan-400/50 transition-colors shadow-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <h3 className="text-cyan-600 dark:text-cyan-400 text-sm font-bold uppercase tracking-widest mb-6 z-10">Access Portal</h3>
                
                <Link to="/login" className="relative group/fingerprint cursor-pointer">
                  <div className="w-20 h-20 rounded-full border border-slate-200 dark:border-cyan-500/30 flex items-center justify-center mb-4 group-hover/fingerprint:border-cyan-400 group-hover/fingerprint:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all duration-300 bg-slate-100 dark:bg-black/20">
                    <Fingerprint className="w-10 h-10 text-cyan-600/70 dark:text-cyan-500/70 group-hover/fingerprint:text-cyan-500 dark:group-hover/fingerprint:text-cyan-400 transition-colors" />
                  </div>
                  <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping opacity-20" />
                </Link>

                <p className="text-slate-500 dark:text-slate-400 text-xs mb-4 max-w-[150px]">
                  Secure login required for personalized deals & cart access.
                </p>

                <Link 
                  to="/login"
                  className="w-full py-2 bg-cyan-100 dark:bg-cyan-900/30 hover:bg-cyan-200 dark:hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold uppercase tracking-wide rounded-lg transition-all hover:shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                >
                  Login Now
                </Link>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-emerald-500/30 rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden shadow-sm"
              >
                 <div className="w-20 h-20 rounded-full border border-emerald-500/30 flex items-center justify-center mb-4 bg-emerald-50 dark:bg-black/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    <User className="w-10 h-10 text-emerald-600 dark:text-emerald-500/70" />
                  </div>
                  <h3 className="text-emerald-600 dark:text-emerald-400 text-lg font-bold mb-1">Welcome Back</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">{user?.name}</p>
                  <div className="w-full h-px bg-emerald-500/20 mb-4" />
                  <div className="flex justify-between w-full text-xs text-slate-500 dark:text-slate-400">
                    <span>Status</span>
                    <span className="text-emerald-600 dark:text-emerald-400">Online</span>
                  </div>
              </motion.div>
            )}

            {/* New Product Filters Widget */}
            <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.1 }}
            >
              <ProductFilters 
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                sortBy={sortBy}
                setSortBy={setSortBy}
                inStockOnly={inStockOnly}
                setInStockOnly={setInStockOnly}
                maxPrice={maxPrice}
              />
            </motion.div>

            {/* AI Support Widget */}
             <AIChatWidget />

          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Search & Filter Bar - Glassmorphic Pill */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-full p-2 flex items-center shadow-lg shadow-black/5 dark:shadow-black/20"
            >
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-500 dark:group-focus-within:text-cyan-400 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search strictly..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 pl-10 pr-4 py-2"
                />
              </div>
              <div className="h-6 w-px bg-slate-300 dark:bg-white/10 mx-2" />
              <div className="relative min-w-[140px]">
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-transparent text-slate-600 dark:text-slate-300 text-sm font-medium outline-none cursor-pointer appearance-none pl-4 pr-8 py-2 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">{cat}</option>
                  ))}
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500 pointer-events-none" />
              </div>
            </motion.div>

            {/* Hero / Limited Deals Banner */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="relative h-64 w-full rounded-2xl overflow-hidden border border-cyan-500/30 group shadow-lg dark:shadow-none"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-100/40 via-blue-100/20 to-purple-100/40 dark:from-cyan-900/40 dark:via-blue-900/20 dark:to-purple-900/40 backdrop-blur-sm z-0" />
              <img 
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop" 
                alt="Banner" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 dark:opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-700" 
              />
              
              <div className="absolute inset-0 flex flex-col justify-center items-center z-10 text-center px-4">
                <motion.div
                   animate={{ 
                     textShadow: ["0 0 10px #00f0ff", "0 0 20px #00f0ff", "0 0 10px #00f0ff"] 
                   }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="text-4xl md:text-5xl font-black text-white dark:text-white uppercase tracking-tighter mb-2 italic drop-shadow-md"
                >
                  Limited-Time Deals
                </motion.div>
                <p className="text-cyan-100 dark:text-cyan-200 text-sm md:text-base font-light tracking-widest uppercase mb-6 border-b border-cyan-500/50 pb-1 shadow-black/20 drop-shadow-sm">
                  Cyber Week Exclusive - Up to 70% Off
                </p>
                <Link 
                  to="/deals"
                  className="px-8 py-3 bg-cyan-500 text-white dark:text-black font-bold uppercase tracking-wider text-xs rounded-none skew-x-[-10deg] hover:bg-white hover:text-cyan-600 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all inline-block"
                >
                  <span className="block skew-x-[10deg]">Shop Now</span>
                </Link>
              </div>

              {/* Decorative Tech Lines */}
              <div className="absolute top-4 left-4 w-20 h-20 border-t-2 border-l-2 border-cyan-500/50 rounded-tl-xl opacity-50" />
              <div className="absolute bottom-4 right-4 w-20 h-20 border-b-2 border-r-2 border-cyan-500/50 rounded-br-xl opacity-50" />
            </motion.div>

            {/* Product Grid */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mt-4">
               <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                 <span className="w-1.5 h-6 bg-cyan-500 rounded-full shadow-[0_0_10px_#06b6d4]"></span>
                 New Arrivals
               </h2>
               <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{filteredProducts.length} Products Found</span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 + 0.2 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white/60 dark:bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-white/10 p-12 text-center">
                <p className="text-slate-500 dark:text-slate-400 text-lg mb-4">No signals detected matching your query.</p>
                <button 
                  onClick={() => { 
                    setSearch(""); 
                    setSelectedCategory("All");
                    setPriceRange([0, maxPrice]);
                    setInStockOnly(false);
                    setSortBy("featured");
                  }}
                  className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 font-bold underline decoration-2 underline-offset-4 transition-all"
                >
                  Reset Sensors
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
