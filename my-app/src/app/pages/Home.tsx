import { useState, useEffect } from "react";
import { Zap, Truck, CreditCard, ArrowRight, Smartphone, Laptop, Gamepad, Camera, Watch, Music, Star } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { AIChatWidget } from "../components/AIChatWidget";
import { motion } from "framer-motion";
import { Link } from "react-router";
import Slider from "react-slick";
import { productAPI } from "../../lib/api";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Categories Data
const CATEGORIES = [
  { name: "Electronics", icon: Music, image: "https://images.unsplash.com/photo-1741745978060-9add161ba2c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwdGVjaCUyMGhlYWRwaG9uZXMlMjBuZW9ufGVufDF8fHx8MTc3MTc3NjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Laptops", icon: Laptop, image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80" },
  { name: "Smartphones", icon: Smartphone, image: "https://images.unsplash.com/photo-1714571767860-5f0e90f4277b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOb3RoaW5nJTIwUGhvbmUlMjAlMjgyJTI5JTIwdHJhbnNwYXJlbnR8ZW58MXx8fHwxNzcxNzcxMTk1fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Gaming", icon: Gamepad, image: "https://images.unsplash.com/photo-1760999896198-b7e780e42500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcxNzc2MjU0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Cameras", icon: Camera, image: "https://images.unsplash.com/photo-1733218430878-902cc0cff502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBjYW1lcmElMjAzNjAlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MTc3MDE5Mnww&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Wearables", icon: Watch, image: "https://images.unsplash.com/photo-1758577515333-e71b713059f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGJpbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MTc3MDE5M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
];

// Hero Slides Data
const HERO_SLIDES = [
  {
    id: 1,
    title: "The Future of Tech",
    subtitle: "Experience the next generation of electronics with LUNA's curated collection.",
    image: "https://images.unsplash.com/photo-1758404196311-70c62a445e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBmdXR1cmlzdGljJTIwY2l0eSUyMG5lb24lMjBsaWdodHN8ZW58MXx8fHwxNzcxNzc2MjQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    cta: "Explore Now",
    link: "/products"
  },
  {
    id: 2,
    title: "Cyberpunk Fashion",
    subtitle: "Dress for the digital age. Neon-infused streetwear for the modern rebel.",
    image: "https://images.unsplash.com/photo-1677494366854-b923dfb57fbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBmYXNoaW9uJTIwbmVvbnxlbnwxfHx8fDE3NzE3NjU2MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    cta: "Shop Style",
    link: "/products"
  },
  {
    id: 3,
    title: "Next-Gen Gaming",
    subtitle: "Immerse yourself in virtual worlds with high-performance gear.",
    image: "https://images.unsplash.com/photo-1760999896198-b7e780e42500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcxNzc2MjU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    cta: "Level Up",
    link: "/products"
  }
];

export function Home() {
  const [products, setProducts] = useState<any[]>([]);

  // Slider Settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
    appendDots: (dots: any) => (
      <div style={{ bottom: "20px" }}>
        <ul className="flex justify-center gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-2 h-2 rounded-full bg-white/30 hover:bg-white/80 transition-all cursor-pointer" />
    )
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productAPI.getAll();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    };
    loadProducts();
  }, []);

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

        <div className="flex-grow flex flex-col gap-12 pb-12">
            
            {/* Hero Carousel */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl dark:shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-white/10"
            >
              <Slider {...sliderSettings}>
                {HERO_SLIDES.map((slide) => (
                  <div key={slide.id} className="relative h-[500px] lg:h-[600px] w-full focus:outline-none">
                     <img 
                       src={slide.image} 
                       alt={slide.title}
                       className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                     <div className="absolute inset-0 flex flex-col justify-center px-12 lg:px-20 max-w-4xl">
                       <motion.h2 
                         initial={{ opacity: 0, x: -30 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.3 }}
                         className="text-5xl lg:text-7xl font-black text-white uppercase italic tracking-tighter mb-4 drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                       >
                         {slide.title}
                       </motion.h2>
                       <motion.p 
                         initial={{ opacity: 0, x: -30 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.5 }}
                         className="text-lg lg:text-2xl text-slate-200 mb-8 max-w-lg font-light leading-relaxed"
                       >
                         {slide.subtitle}
                       </motion.p>
                       <motion.div
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.7 }}
                       >
                         <Link 
                           to={slide.link}
                           className="inline-flex items-center gap-2 px-10 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wider rounded-none skew-x-[-10deg] transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] text-lg"
                         >
                           <span className="skew-x-[10deg]">{slide.cta}</span>
                           <ArrowRight className="w-5 h-5 skew-x-[10deg]" />
                         </Link>
                       </motion.div>
                     </div>
                  </div>
                ))}
              </Slider>
            </motion.div>

            {/* Shop by Category */}
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">Explore Categories</h2>
                <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full shadow-[0_0_10px_#06b6d4]"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {CATEGORIES.map((cat, i) => (
                  <Link 
                    key={i} 
                    to={`/products`} // In a real app this would filter, for now just goes to products
                    className="group relative h-48 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-cyan-500/50 transition-colors shadow-lg"
                  >
                    <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
                      <div className="p-3 bg-white/10 backdrop-blur-md rounded-full mb-3 group-hover:bg-cyan-500 group-hover:text-black text-white transition-colors duration-300">
                        <cat.icon className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-bold text-white uppercase tracking-wider">{cat.name}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Features / Value Props */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Instant Digital Delivery", desc: "Software keys delivered in seconds directly to your inbox." },
                { icon: Truck, title: "Global Express Shipping", desc: "Hardware shipped within 24 hours to anywhere on Earth." },
                { icon: CreditCard, title: "Secure Transactions", desc: "Encrypted payments via LUNA Pay with fraud protection." },
              ].map((feature, i) => (
                <div key={i} className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/5 rounded-2xl p-8 flex flex-col items-center text-center hover:bg-white/80 dark:hover:bg-slate-800/60 transition-colors group">
                  <div className="p-4 bg-cyan-100 dark:bg-cyan-900/20 rounded-full text-cyan-600 dark:text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg uppercase mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Featured Products Preview */}
            <div className="space-y-8">
               <div className="flex items-end justify-between border-b border-slate-200 dark:border-white/10 pb-4">
                 <div>
                   <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-1">Trending Now</h2>
                   <p className="text-slate-500 dark:text-slate-400 text-sm">Top picks from our community</p>
                 </div>
                 <Link to="/products" className="group flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold uppercase text-sm hover:text-cyan-500 transition-colors">
                   View All Products
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map((product) => (
                   <Link key={product._id} to={`/products`} className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-lg hover:-translate-y-1">
                     <div className="aspect-square bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                       <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                       <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-white flex items-center gap-1">
                         <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                         {product.rating}
                       </div>
                     </div>
                     <div className="p-4">
                       <h3 className="font-bold text-slate-900 dark:text-white truncate mb-1">{product.name}</h3>
                       <p className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">₹{product.price.toLocaleString()}</p>
                     </div>
                   </Link>
                ))}
              </div>
            </div>
            
            {/* Newsletter Section */}
            <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-8 lg:p-16 relative overflow-hidden text-center flex flex-col items-center justify-center gap-8 border border-white/10 shadow-2xl">
               <div className="relative z-10 max-w-2xl">
                 <h2 className="text-4xl lg:text-5xl font-black text-white uppercase italic tracking-tighter mb-4">Join the Inner Circle</h2>
                 <p className="text-indigo-200 text-lg">Get exclusive access to secret drops, early bird discounts, and the latest tech news delivered to your neural link.</p>
               </div>
               
               <div className="relative z-10 w-full max-w-md flex flex-col sm:flex-row gap-3">
                 <input 
                   type="email" 
                   placeholder="Enter your email address" 
                   className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors backdrop-blur-sm"
                 />
                 <button className="px-8 py-4 bg-white text-indigo-900 font-bold uppercase tracking-wider rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
                   Subscribe
                 </button>
               </div>
               
               {/* Background patterns */}
               <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
               <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/2" />
            </div>

        </div>
      </div>
      
      {/* AI Chat Widget always present */}
      <AIChatWidget />
    </div>
  );
}
