import { useState, useRef, useEffect } from "react";
import { Zap, X, Send, Bot, User, Loader2, ArrowLeft, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { db, initMockDB, formatCurrency } from "../../lib/utils";
import { useCart } from "../context/CartContext";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  products?: any[];
}

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  discount?: number;
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Greetings. I am the LUNA AI Assistant. How can I assist your acquisition protocols today?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, selectedProduct]);

  // Ensure DB is initialized
  useEffect(() => {
    initMockDB();
  }, []);

  const generateResponse = async (query: string) => {
    setIsTyping(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    const lowerQuery = query.toLowerCase();
    const allProducts = db.products.find();
    let responseText = "";
    let foundProducts: any[] = [];

    // Enhanced Keyword Mapping for "Smarter" Search
    const keywordMap: Record<string, string> = {
      "laptop": "laptops",
      "computer": "laptops",
      "mac": "laptops",
      "pc": "laptops",
      "phone": "smartphones",
      "mobile": "smartphones",
      "android": "smartphones",
      "iphone": "smartphones",
      "camera": "cameras",
      "photo": "cameras",
      "video": "cameras",
      "headphone": "electronics",
      "audio": "electronics",
      "music": "electronics",
      "shoe": "fashion",
      "sneaker": "fashion",
      "wear": "fashion",
      "clothes": "fashion",
      "game": "gaming",
      "console": "gaming",
      "playstation": "gaming",
      "ps5": "gaming"
    };

    // Check for mapped keywords first
    let mappedCategory = "";
    for (const [key, value] of Object.entries(keywordMap)) {
      if (lowerQuery.includes(key)) {
        mappedCategory = value;
        break;
      }
    }

    // Basic Intent Recognition Logic
    if (lowerQuery.includes("hello") || lowerQuery.includes("hi") || lowerQuery.includes("hey")) {
      responseText = "System online. Ready to process your request.";
    } else if (lowerQuery.includes("help") || lowerQuery.includes("what can you do")) {
      responseText = "I can locate products, compare prices, or check stock levels. Try searching for 'headphones' or 'laptops'.";
    } else if (lowerQuery.includes("who are you") || lowerQuery.includes("your name")) {
        responseText = "I am LUNA, your automated shopping assistant. I am programmed to facilitate efficient product acquisition.";
    } else if (lowerQuery.includes("website") || lowerQuery.includes("store") || lowerQuery.includes("shop") || lowerQuery.includes("about luna")) {
        responseText = "LUNA is a premier cyberpunk-themed e-commerce hub, providing futuristic tech and fashion for the modern era. We specialize in high-performance electronics and avant-garde wearables.";
    } else if (lowerQuery.includes("backend") || lowerQuery.includes("frontend") || lowerQuery.includes("tech") || lowerQuery.includes("stack") || lowerQuery.includes("built with")) {
        responseText = "LUNA is architected using React 18 and Tailwind CSS v4 for a high-performance frontend experience. Our backend currently utilizes a client-side simulated database for zero-latency interactions.";
    } else if (lowerQuery.includes("suggestion") || lowerQuery.includes("improve") || lowerQuery.includes("change") || lowerQuery.includes("feedback")) {
        responseText = "My heuristic algorithms indicate the interface is operating at 99.9% efficiency. However, expanding the inventory module with quantum computing peripherals would be optimal.";
    } else if (lowerQuery.includes("thank")) {
        responseText = "You are welcome. Proceeding with standby protocols.";
    } else if (["good", "great", "cool", "nice", "awesome"].some(word => lowerQuery.includes(word))) {
        responseText = "Affirmative. I function at optimal efficiency. Ready for next query.";
    } else if (lowerQuery.includes("cheap") || lowerQuery.includes("budget") || lowerQuery.includes("under")) {
       const budget = lowerQuery.match(/\d+/);
       const limit = budget ? parseInt(budget[0]) : 500;
       foundProducts = allProducts.filter((p: any) => p.price < limit);
       responseText = foundProducts.length > 0 
         ? `I have identified ${foundProducts.length} units within that credit allocation.` 
         : "No units found matching that price constraint.";
    } else if (lowerQuery.includes("discount") || lowerQuery.includes("deal") || lowerQuery.includes("sale") || lowerQuery.includes("offer")) {
       foundProducts = allProducts.filter((p: any) => p.discount && p.discount > 0).sort((a: any, b: any) => (b.discount || 0) - (a.discount || 0));
       responseText = foundProducts.length > 0 
         ? `Affirmative. I have detected ${foundProducts.length} items with active price reductions. Displaying top deals now.` 
         : "Negative. No active discounts detected in the current cycle.";
    } else {
      // Clean query of common conversational fillers
      const cleanQuery = lowerQuery
        .replace(/show me/g, "")
        .replace(/show/g, "")
        .replace(/find/g, "")
        .replace(/search for/g, "")
        .replace(/looking for/g, "")
        .replace(/do you have/g, "")
        .replace(/can you/g, "")
        .replace(/them/g, "")
        .trim();

      if (!cleanQuery) {
           // If the query was just "show them" or "show me", show popular items
           foundProducts = allProducts.sort((a: any, b: any) => b.rating - a.rating).slice(0, 5);
           responseText = "Displaying top-rated inventory items.";
      } else {
          // General Product Search with Keyword Mapping
          foundProducts = allProducts.filter((p: any) => {
            const matchesText = 
              p.name.toLowerCase().includes(cleanQuery) || 
              p.category.toLowerCase().includes(cleanQuery) ||
              p.description.toLowerCase().includes(cleanQuery);
            
            const matchesMappedCategory = mappedCategory 
              ? p.category.toLowerCase().includes(mappedCategory)
              : false;

            return matchesText || matchesMappedCategory;
          });

          if (foundProducts.length > 0) {
            responseText = `Scan complete. I have located ${foundProducts.length} relevant items in our inventory.`;
          } else {
            // Fallback: Suggest categories if nothing found
            const categories = [...new Set(allProducts.map((p: any) => p.category))].join(", ");
            responseText = `Negative. No matching inventory detected for "${query}". Our current database includes: ${categories}.`;
          }
      }
    }

    const aiMessage: Message = {
      id: Date.now().toString(),
      sender: "ai",
      text: responseText,
      products: foundProducts.slice(0, 3) // Limit to top 3
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: inputValue
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue("");
    
    generateResponse(currentInput);
  };

  const handleAddToCart = (product: Product) => {
      const finalPrice = product.discount 
        ? product.price * (1 - product.discount / 100) 
        : product.price;

      addToCart({ ...product, price: finalPrice });
      
      // Optional: Add a system message confirming the add
      const confirmationMsg: Message = {
          id: Date.now().toString(),
          sender: "ai",
          text: `Confirmed. Added ${product.name} to your cart.`
      };
      setMessages(prev => [...prev, confirmationMsg]);
      setSelectedProduct(null); // Return to chat view
  };

  return (
    <>
      {/* Widget Trigger Card - Visible when Chat is CLOSED */}
      {!isOpen && (
        <motion.div 
          layoutId="chat-widget"
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-purple-500/60 rounded-2xl p-5 relative overflow-hidden group cursor-pointer hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all shadow-md"
        >
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-purple-500/30 rounded-full blur-[30px] group-hover:bg-purple-500/50 transition-colors" />
          <h3 className="text-purple-700 dark:text-purple-400 text-xs font-bold uppercase tracking-widest mb-2 shadow-purple-500/20 drop-shadow-sm">AI Assistant</h3>
          <p className="text-slate-600 dark:text-slate-300 text-xs mb-3 font-medium">Need help finding a product?</p>
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 text-xs font-bold group-hover:text-purple-800 dark:group-hover:text-white transition-colors">
            <span>Start Chat</span>
            <Zap className="w-3 h-3 fill-current" />
          </div>
        </motion.div>
      )}

      {/* Expanded Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            layoutId="chat-widget"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/50 dark:bg-black/50 backdrop-blur-sm lg:relative lg:inset-auto lg:p-0 lg:bg-transparent lg:backdrop-blur-none"
          >
             {/* Backdrop click to close on mobile */}
             <div className="absolute inset-0 lg:hidden" onClick={() => setIsOpen(false)} />

             <div className="w-full max-w-md lg:w-full bg-white dark:bg-[#0a0f1c] lg:bg-white/80 dark:lg:bg-slate-900/60 backdrop-blur-xl border border-purple-500/30 rounded-2xl flex flex-col h-[600px] shadow-2xl shadow-purple-900/10 dark:shadow-purple-900/20 overflow-hidden relative z-10 transition-all duration-300">
                
                {/* Header */}
                <div className="p-4 border-b border-purple-500/20 flex justify-between items-center bg-purple-100 dark:bg-purple-900/10">
                  <div className="flex items-center gap-3">
                    {selectedProduct ? (
                         <button onClick={() => setSelectedProduct(null)} className="mr-1 hover:text-black dark:hover:text-white text-slate-500 dark:text-slate-400 transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                         </button>
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/50 relative">
                           <Bot className="w-4 h-4 text-purple-600 dark:text-purple-300" />
                           <div className="absolute top-0 right-0 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_5px_#4ade80]" />
                        </div>
                    )}
                    
                    <div>
                      <h3 className="text-purple-700 dark:text-purple-300 text-sm font-bold uppercase tracking-wider">
                          {selectedProduct ? "Product Details" : (
                            <span>
                              <span className="text-cyan-500 dark:text-cyan-400">L</span>
                              <span className="text-slate-800 dark:text-white">U</span>
                              <span className="text-cyan-500 dark:text-cyan-400">NA</span>
                              <span className="ml-1">AI</span>
                            </span>
                          )}
                      </h3>
                      {!selectedProduct && <p className="text-[10px] text-slate-500 dark:text-slate-400">Online • Unlimited Access</p>}
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsOpen(false); setSelectedProduct(null); }}
                    className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-full text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Main Content Area - Swaps between Chat and Product Detail */}
                <div className="flex-1 overflow-hidden relative">
                    <AnimatePresence mode="wait">
                        {selectedProduct ? (
                            <motion.div 
                                key="product-detail"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-purple-900/50"
                            >
                                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black/20">
                                    <img src={selectedProduct.image} className="w-full h-full object-cover" />
                                    <div className="absolute top-2 left-2 bg-white/80 dark:bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] uppercase font-bold text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
                                        {selectedProduct.category}
                                    </div>
                                    {selectedProduct.discount && (
                                        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-[10px] uppercase font-bold shadow-lg">
                                            {selectedProduct.discount}% OFF
                                        </div>
                                    )}
                                </div>

                                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{selectedProduct.name}</h2>
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex text-amber-500 dark:text-amber-400 text-xs">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={i < Math.floor(selectedProduct.rating) ? "fill-current" : "text-slate-300 dark:text-slate-600"}>★</span>
                                        ))}
                                    </div>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">({selectedProduct.reviews} reviews)</span>
                                </div>

                                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-6 border-l-2 border-purple-500/50 pl-3">
                                    {selectedProduct.description}
                                </p>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-white/10">
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Price</p>
                                        {selectedProduct.discount ? (
                                            <div>
                                                <span className="text-xs text-slate-400 line-through mr-1">{formatCurrency(selectedProduct.price)}</span>
                                                <span className="text-xl font-bold text-red-500 dark:text-red-400">
                                                    {formatCurrency(selectedProduct.price * (1 - selectedProduct.discount / 100))}
                                                </span>
                                            </div>
                                        ) : (
                                            <p className="text-xl font-bold text-cyan-600 dark:text-cyan-400">{formatCurrency(selectedProduct.price)}</p>
                                        )}
                                    </div>
                                    <button 
                                        onClick={() => handleAddToCart(selectedProduct)}
                                        disabled={selectedProduct.stock <= 0}
                                        className="flex items-center gap-2 px-6 py-2 bg-cyan-500 text-white dark:text-black text-xs font-bold uppercase tracking-wider rounded hover:bg-cyan-600 dark:hover:bg-white hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <ShoppingBag className="w-4 h-4" />
                                        <span>Add to Cart</span>
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="chat-messages"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="h-full flex flex-col"
                            >
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-purple-900/50">
                                    {messages.map((msg) => (
                                        <div 
                                        key={msg.id} 
                                        className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                                        >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                                            msg.sender === 'user' 
                                            ? 'bg-cyan-100 dark:bg-cyan-900/20 border-cyan-500/30' 
                                            : 'bg-purple-100 dark:bg-purple-900/20 border-purple-500/30'
                                        }`}>
                                            {msg.sender === 'user' ? (
                                            <User className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                                            ) : (
                                            <Bot className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                            )
                                            }
                                        </div>
                                        
                                        <div className={`flex flex-col gap-2 max-w-[80%]`}>
                                            <div className={`p-3 rounded-xl text-xs leading-relaxed border ${
                                            msg.sender === 'user'
                                                ? 'bg-cyan-50 dark:bg-cyan-900/10 border-cyan-500/20 text-cyan-900 dark:text-cyan-100 rounded-tr-none'
                                                : 'bg-purple-50 dark:bg-purple-900/10 border-purple-500/20 text-purple-900 dark:text-purple-100 rounded-tl-none'
                                            }`}>
                                            {msg.text}
                                            </div>

                                            {/* Product Recommendations within Chat */}
                                            {msg.products && msg.products.length > 0 && (
                                            <div className="space-y-2 mt-1">
                                                {msg.products.map(prod => (
                                                <div 
                                                    key={prod._id} 
                                                    onClick={() => setSelectedProduct(prod)}
                                                    className="cursor-pointer block p-2 bg-slate-50 dark:bg-black/20 rounded border border-slate-200 dark:border-white/5 hover:border-purple-500/30 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all group flex gap-3 items-center"
                                                >
                                                    <div className="w-10 h-10 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-300 dark:border-white/5">
                                                    <img src={prod.image} className="w-full h-full object-cover opacity-90 dark:opacity-80 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <div className="overflow-hidden">
                                                    <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200 truncate group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">{prod.name}</p>
                                                    <p className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono">
                                                        {prod.discount ? formatCurrency(prod.price * (1 - prod.discount / 100)) : formatCurrency(prod.price)}
                                                        {prod.discount && <span className="ml-1 text-[8px] text-red-500 line-through">{formatCurrency(prod.price)}</span>}
                                                    </p>
                                                    </div>
                                                </div>
                                                ))}
                                            </div>
                                            )}
                                        </div>
                                        </div>
                                    ))}
                                    
                                    {isTyping && (
                                        <div className="flex gap-3">
                                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                                            <Bot className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                        </div>
                                        <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-500/20 rounded-xl rounded-tl-none p-3 flex items-center gap-1">
                                            <span className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-1 h-1 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>
                                {/* Input Area */}
                                <div className="p-3 border-t border-purple-500/20 bg-purple-50 dark:bg-purple-900/5 mt-auto">
                                    <form 
                                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                        className="relative flex items-center gap-2"
                                    >
                                        <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Ask about products..."
                                        className="flex-1 bg-white dark:bg-black/20 border border-slate-200 dark:border-purple-500/30 rounded-lg px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-300/30 focus:outline-none focus:border-purple-400 transition-colors"
                                        disabled={isTyping}
                                        />
                                        <button 
                                        type="submit"
                                        disabled={!inputValue.trim() || isTyping}
                                        className="p-2.5 bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-lg border border-purple-500/30 hover:bg-purple-200 dark:hover:bg-purple-500/40 hover:text-purple-800 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                        {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                        </button>
                                    </form>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
