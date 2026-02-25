import { useState, useEffect } from "react";
import { Plus, Eye, ShoppingBag, X, Star, Send, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { formatCurrency } from "../../lib/utils";

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  description?: string;
  features?: string[];
  discount?: number;
}

interface Review {
  id: number | string;
  user: string;
  rating: number;
  date: string;
  comment: string;
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "" });

  // Use product features if available, otherwise fallback to defaults
  const features = product.features || [
    "High-fidelity audio architecture",
    "Active Noise Cancellation Pro",
    "30-hour battery life",
    "Voice assistant compatible"
  ];

  // Load reviews from localStorage or use defaults
  useEffect(() => {
    const storedReviews = localStorage.getItem(`megamart_reviews_${product._id}`);
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    } else {
      // Default mock reviews
      setReviews([
        {
          id: 1,
          user: "Alex K.",
          rating: 5,
          date: "2 days ago",
          comment: "Absolutely mind-blowing quality. The neon accents match my setup perfectly. Sound is crisp and bass is deep."
        },
        {
          id: 2,
          user: "Sarah J.",
          rating: 5,
          date: "1 week ago",
          comment: "Fast shipping and great packaging. Worth every credit. The holographic finish is even better in person."
        },
        {
          id: 3,
          user: "Mike R.",
          rating: 4,
          date: "2 weeks ago",
          comment: "Solid build quality, but the interface took a minute to learn. Once you get it, it's seamless. Deducted one star for the manual."
        }
      ]);
    }
  }, [product._id]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const review: Review = {
      id: Date.now(),
      user: newReview.name,
      rating: newReview.rating,
      date: "Just now",
      comment: newReview.comment
    };

    const updatedReviews = [review, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`megamart_reviews_${product._id}`, JSON.stringify(updatedReviews));
    
    // Reset form
    setNewReview({ name: "", rating: 5, comment: "" });
    setIsWritingReview(false);
  };

  // Calculate average rating based on current reviews (including new ones)
  const currentRating = reviews.length > 0 
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length 
    : product.rating;
  
  const discountedPrice = product.discount 
    ? product.price * (1 - product.discount / 100) 
    : product.price;

  const formattedPrice = formatCurrency(product.price);
  const formattedDiscountedPrice = formatCurrency(discountedPrice);

  return (
    <>
      <div className="relative group/card h-full">
        {/* Glass Effect & Border */}
        <div className="absolute inset-0 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl group-hover/card:border-cyan-400/50 group-hover/card:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-500 overflow-hidden" />
        
        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-100/30 dark:via-cyan-900/10 to-blue-100/50 dark:to-blue-900/30 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 p-4 h-full flex flex-col">
          {/* Image Container - Floating Effect */}
          <div 
            onClick={() => setShowModal(true)}
            className="relative h-48 w-full rounded-xl overflow-hidden mb-4 bg-slate-100 dark:bg-black/20 group-hover/card:scale-[1.02] transition-transform duration-500 border border-slate-200 dark:border-white/5 group-hover/card:border-cyan-500/20 cursor-pointer"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="h-full w-full object-cover object-center opacity-90 group-hover/card:opacity-100 transition-opacity"
            />
            
            {/* Stock Badge */}
            {product.stock <= 0 && (
              <div className="absolute inset-0 bg-white/80 dark:bg-black/80 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-red-500 font-bold uppercase tracking-widest border border-red-500/50 px-3 py-1 bg-red-100 dark:bg-red-900/20 text-xs">Out of Stock</span>
              </div>
            )}

            {/* Discount Badge */}
            {product.discount && product.stock > 0 && (
              <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-[10px] uppercase font-bold shadow-lg z-20 animate-pulse">
                {product.discount}% OFF
              </div>
            )}

            {/* Holographic Overlay on Image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent opacity-0 group-hover/card:opacity-100 pointer-events-none" />
            
            {/* Category Tag */}
            <div className="absolute top-2 left-2 bg-white/80 dark:bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] uppercase font-bold text-cyan-600 dark:text-cyan-400 border border-cyan-500/30 shadow-lg">
              {product.category}
            </div>
            
            {/* View Details Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 bg-white/40 dark:bg-black/40 backdrop-blur-[2px]">
               <span className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-black/60 text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider rounded border border-slate-300 dark:border-white/20 hover:bg-cyan-500 hover:text-white dark:hover:text-black hover:border-cyan-400 transition-colors">
                 <Eye className="w-3 h-3" /> View Details
               </span>
            </div>
          </div>
          
          {/* Product Details */}
          <div className="flex-grow flex flex-col justify-between">
            <div>
              <h3 
                onClick={() => setShowModal(true)}
                className="font-bold text-base text-slate-800 dark:text-slate-100 line-clamp-2 mb-1 group-hover/card:text-cyan-600 dark:group-hover/card:text-cyan-300 transition-colors drop-shadow-sm dark:drop-shadow-md cursor-pointer hover:underline decoration-cyan-500/50 underline-offset-4"
              >
                {product.name}
              </h3>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex text-amber-500 dark:text-amber-400 text-[10px] gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(product.rating) ? "fill-current" : "text-slate-300 dark:text-slate-600"}>★</span>
                  ))}
                </div>
                <span className="text-[10px] text-slate-500">({product.reviews})</span>
              </div>
            </div>
            
            <div className="mt-2 pt-3 border-t border-slate-200 dark:border-white/10 flex items-end justify-between">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Price</p>
                {product.discount ? (
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 line-through decoration-red-500/50">{formattedPrice}</span>
                    <p className="text-lg font-bold text-red-500 dark:text-red-400 group-hover/card:text-red-600 dark:group-hover/card:text-red-300 transition-colors shadow-red-500/50 drop-shadow-[0_0_5px_rgba(239,68,68,0.2)]">
                      {formattedDiscountedPrice}
                    </p>
                  </div>
                ) : (
                  <p className="text-lg font-bold text-slate-900 dark:text-white group-hover/card:text-cyan-600 dark:group-hover/card:text-cyan-400 transition-colors shadow-cyan-500/50 drop-shadow-[0_0_5px_rgba(6,182,212,0.2)]">
                    {formattedPrice}
                  </p>
                )}
              </div>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  if (product.stock > 0) {
                    addToCart({...product, price: discountedPrice, discount: 0}); // Add discounted price to cart with no additional discount
                  }
                }}
                disabled={product.stock <= 0}
                className="group/btn relative px-4 py-2 bg-slate-200/50 dark:bg-slate-800/50 text-slate-800 dark:text-white text-xs font-bold uppercase tracking-wider overflow-hidden rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-500/20 border border-slate-300 dark:border-white/10 hover:border-cyan-500/50 transition-all active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-2 group-hover/btn:text-cyan-600 dark:group-hover/btn:text-cyan-300 transition-colors">
                  {product.stock <= 0 ? "Out of Stock" : "Quick Buy"}
                </span>
                <div className="absolute inset-0 bg-cyan-500/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500/30 rounded-tl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500/30 rounded-tr opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500/30 rounded-bl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500/30 rounded-br opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Detail Modal */}
      {showModal && createPortal(
        <AnimatePresence>
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             onClick={() => setShowModal(false)}
             className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm p-4"
           >
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               onClick={(e) => e.stopPropagation()}
               className="bg-white dark:bg-[#0a0f1c] w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-200 dark:border-cyan-500/30 shadow-2xl dark:shadow-[0_0_50px_rgba(6,182,212,0.15)] relative flex flex-col md:flex-row transition-colors"
             >
               {/* Close Button */}
               <button 
                 onClick={() => setShowModal(false)}
                 className="absolute top-4 right-4 z-10 p-2 bg-white/80 dark:bg-black/40 rounded-full text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white hover:bg-red-500/10 dark:hover:bg-red-500/20 transition-all border border-slate-200 dark:border-white/5 hover:border-red-500/50"
               >
                 <X className="w-5 h-5" />
               </button>

               {/* Left Column: Image (Sticky on Desktop) */}
               <div className="w-full md:w-5/12 bg-slate-50 dark:bg-black/20 flex items-center justify-center p-8 md:p-12 border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/10 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
                 
                 {/* Decorative Elements */}
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-50" />
                 <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-50" />
                 
                 <img 
                   src={product.image} 
                   alt={product.name} 
                   className="w-full h-auto object-contain max-h-[400px] relative z-10 drop-shadow-xl dark:drop-shadow-2xl hover:scale-105 transition-transform duration-700 mix-blend-multiply dark:mix-blend-normal" 
                 />
                 
                 {/* Modal Discount Badge */}
                 {product.discount && product.stock > 0 && (
                    <div className="absolute top-6 right-6 bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm uppercase font-bold shadow-lg z-20 animate-pulse border border-red-400">
                        {product.discount}% OFF
                    </div>
                 )}
                 
                 <div className="absolute bottom-6 left-6 right-6 flex justify-center gap-2">
                   {[...Array(3)].map((_, i) => (
                     <div key={i} className={`h-1 rounded-full ${i === 0 ? "w-8 bg-cyan-500" : "w-2 bg-slate-300 dark:bg-white/20"}`} />
                   ))}
                 </div>
               </div>

               {/* Right Column: Details (Scrollable) */}
               <div className="w-full md:w-7/12 flex flex-col h-full max-h-[60vh] md:max-h-[90vh]">
                 <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
                   {/* Header */}
                   <div className="mb-6">
                     <div className="flex items-center gap-3 mb-2">
                       <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold text-cyan-700 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/20 border border-cyan-500/30">
                         {product.category}
                       </span>
                       {product.stock > 0 ? (
                         <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-500/30">
                           In Stock
                         </span>
                       ) : (
                         <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/20 border border-red-500/30">
                           Out of Stock
                         </span>
                       )}
                     </div>
                     <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">{product.name}</h2>
                     
                     <div className="flex items-center gap-4">
                        <div className="flex text-amber-500 dark:text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < Math.floor(currentRating) ? "fill-current" : "text-slate-300 dark:text-slate-700"}`} />
                          ))}
                        </div>
                        <span className="text-sm text-slate-500 dark:text-slate-400 border-l border-slate-300 dark:border-white/10 pl-4">{reviews.length} Customer Reviews</span>
                     </div>
                   </div>

                   {/* Description */}
                   <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-sm md:text-base">
                     {product.description || "Experience next-generation performance with premium materials and cutting-edge technology designed for the modern user. This product features state-of-the-art components housed in a durable, aesthetic chassis."}
                   </p>

                   {/* Features */}
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                     {features.map((feature, i) => (
                       <div key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/5 p-3 rounded-lg border border-slate-200 dark:border-white/5 hover:border-cyan-500/30 transition-colors">
                         <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_5px_#06b6d4]" />
                         {feature}
                       </div>
                     ))}
                   </div>

                   {/* Customer Reviews Section */}
                   <div className="mb-4 pt-6 border-t border-slate-200 dark:border-white/10">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                          Customer Reviews <span className="text-xs text-slate-500 font-normal normal-case">({reviews.length})</span>
                        </h3>
                        {!isWritingReview && (
                          <button 
                            onClick={() => setIsWritingReview(true)}
                            className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 uppercase tracking-wider border border-cyan-500/30 px-3 py-1.5 rounded hover:bg-cyan-500/10 transition-colors flex items-center gap-2"
                          >
                            <Plus className="w-3 h-3" /> Write Review
                          </button>
                        )}
                     </div>

                     {/* Write Review Form */}
                     <AnimatePresence>
                       {isWritingReview && (
                         <motion.form 
                           initial={{ height: 0, opacity: 0 }}
                           animate={{ height: "auto", opacity: 1 }}
                           exit={{ height: 0, opacity: 0 }}
                           onSubmit={handleSubmitReview}
                           className="bg-slate-50 dark:bg-black/40 border border-cyan-500/30 rounded-xl p-4 mb-6 overflow-hidden"
                         >
                            <div className="flex justify-between items-center mb-4">
                              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Write a Review</h4>
                              <button 
                                type="button" 
                                onClick={() => setIsWritingReview(false)}
                                className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <div className="space-y-4">
                              <div>
                                <label className="block text-[10px] uppercase text-slate-500 font-bold mb-1">Your Rating</label>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      type="button"
                                      onClick={() => setNewReview({...newReview, rating: star})}
                                      className="focus:outline-none transition-transform hover:scale-110"
                                    >
                                      <Star 
                                        className={`w-6 h-6 ${star <= newReview.rating ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-700"}`} 
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <label className="block text-[10px] uppercase text-slate-500 font-bold mb-1">Your Name</label>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                  <input 
                                    type="text" 
                                    required
                                    value={newReview.name}
                                    onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                                    placeholder="Enter your name"
                                    className="w-full bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                                  />
                                </div>
                              </div>
                              
                              <div>
                                <label className="block text-[10px] uppercase text-slate-500 font-bold mb-1">Review</label>
                                <textarea 
                                  required
                                  value={newReview.comment}
                                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                                  placeholder="Share your thoughts about this product..."
                                  rows={3}
                                  className="w-full bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded-lg p-3 text-sm text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 resize-none"
                                />
                              </div>
                              
                              <button 
                                type="submit"
                                className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm uppercase tracking-wide shadow-md"
                              >
                                <Send className="w-4 h-4" /> Submit Review
                              </button>
                            </div>
                         </motion.form>
                       )}
                     </AnimatePresence>

                     <div className="space-y-4">
                       {reviews.map((review) => (
                         <div key={review.id} className="bg-slate-50 dark:bg-black/20 rounded-xl p-4 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 transition-colors">
                           <div className="flex justify-between items-start mb-2">
                             <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-500/20 dark:to-blue-500/20 flex items-center justify-center text-xs font-bold text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
                                 {review.user.charAt(0)}
                               </div>
                               <div>
                                 <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{review.user}</p>
                                 <div className="flex text-amber-500 dark:text-amber-400 text-[10px] gap-0.5">
                                   {[...Array(5)].map((_, j) => (
                                     <Star key={j} className={`w-3 h-3 ${j < review.rating ? "fill-current" : "text-slate-300 dark:text-slate-700"}`} />
                                   ))}
                                 </div>
                               </div>
                             </div>
                             <span className="text-[10px] text-slate-500 bg-white dark:bg-white/5 px-2 py-1 rounded">{review.date}</span>
                           </div>
                           <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">"{review.comment}"</p>
                         </div>
                       ))}
                     </div>
                   </div>
                 </div>

                 {/* Sticky Footer */}
                 <div className="p-6 md:p-8 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0f1c] mt-auto relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
                    <div className="flex items-center justify-center gap-6">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Price</p>
                        <div className="flex items-baseline gap-2">
                          {product.discount ? (
                            <>
                                <span className="text-sm text-slate-400 line-through mr-1">{formattedPrice}</span>
                                <p className="text-3xl font-bold text-red-500 dark:text-red-400">{formattedDiscountedPrice}</p>
                            </>
                          ) : (
                            <p className="text-3xl font-bold text-slate-900 dark:text-white">{formattedPrice}</p>
                          )}
                          
                          {product.stock > 0 && <span className="text-xs text-emerald-600 dark:text-emerald-400">In Stock</span>}
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => {
                          if (product.stock > 0) {
                            addToCart({...product, price: discountedPrice, discount: 0}); // Add discounted price
                            setShowModal(false);
                          }
                        }}
                        disabled={product.stock <= 0}
                        className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold uppercase tracking-widest py-4 rounded-xl hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:from-slate-500 disabled:to-slate-600 flex items-center justify-center gap-3 group active:scale-[0.98]"
                      >
                        <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span className="hidden sm:inline">{product.stock <= 0 ? "Out of Stock" : "Add to Cart"}</span>
                        <span className="sm:hidden">{product.stock <= 0 ? "Out" : "Add"}</span>
                      </button>
                    </div>
                 </div>
               </div>
             </motion.div>
           </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
