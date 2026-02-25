import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";
import { formatCurrency } from "../../lib/utils";
import { orderAPI } from "../../lib/api";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar";

export function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();

  const handleCheckout = async () => {
    try {
      // Create order via API
      const order = {
        items: cart.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price, // Use the price already stored (which is already discounted from ProductCard)
          quantity: item.quantity,
          image: item.image
        })),
        totalAmount: total,
        shippingAddress: {
          street: "123 Main St",
          city: "Mumbai",
          state: "MH",
          zipCode: "400001",
          country: "India"
        },
        paymentMethod: "card",
        paymentStatus: "pending"
      };
      
      console.log('Order being sent to backend:', JSON.stringify(order, null, 2));
      
      await orderAPI.createOrder(order);
      clearCart();
      toast.success("Order placed successfully! Thank you for shopping.");
    } catch (error) {
      console.error("Checkout failed:", error);
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#030014] transition-colors duration-500">
        <Navbar />
        <div className="flex items-center justify-center p-4 h-[calc(100vh-64px)]">
          <div className="text-center max-w-md">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="w-32 h-32 bg-indigo-50 dark:bg-cyan-900/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(79,70,229,0.2)] dark:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
            >
              <ShoppingBag className="h-16 w-16 text-indigo-400 dark:text-cyan-400/50" />
            </motion.div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight drop-shadow-lg">Your cart is empty</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 text-lg">Looks like you haven't added anything to your cart yet.</p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 bg-indigo-600 dark:bg-cyan-600 hover:bg-indigo-700 dark:hover:bg-cyan-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] transition-colors duration-500">
      <Navbar />
      <div className="py-12 px-4 relative overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 dark:bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-fuchsia-600/10 dark:bg-magenta-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10 tracking-tight flex items-center gap-4">
            <ShoppingBag className="h-10 w-10 text-indigo-600 dark:text-cyan-400" />
            Shopping Cart
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item, index) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={item._id} 
                  className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-white/10 flex items-center gap-6 group hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300"
                >
                  <div className="h-28 w-28 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/5 relative">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl text-slate-900 dark:text-white truncate mb-2 group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">{item.name}</h3>
                    <p className="text-indigo-600 dark:text-cyan-400 font-bold text-lg dark:drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]">{formatCurrency(item.price)}</p>
                  </div>

                  <div className="flex flex-col items-end gap-4">
                    <div className="flex items-center gap-3 bg-slate-50 dark:bg-white/5 rounded-lg p-1.5 border border-slate-200 dark:border-white/10">
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-1.5 hover:bg-white dark:hover:bg-white/10 rounded-md text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 disabled:opacity-30 transition-colors shadow-sm"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-1.5 hover:bg-white dark:hover:bg-white/10 rounded-md text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors shadow-sm"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-cyan-500/30 sticky top-24 dark:shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-b border-slate-100 dark:border-white/10 pb-4">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400 text-lg">
                    <span>Subtotal</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">{formatCurrency(total)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400 text-lg">
                    <span>Shipping</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold uppercase text-sm bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded">Free</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400 text-lg">
                    <span>Tax (Estimated)</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">{formatCurrency(total * 0.08)}</span>
                  </div>
                  <div className="h-px bg-slate-200 dark:bg-white/10 my-6" />
                  <div className="flex justify-between text-2xl font-extrabold text-slate-900 dark:text-white">
                    <span>Total</span>
                    <span className="text-indigo-600 dark:text-cyan-400 dark:drop-shadow-[0_0_10px_rgba(0,240,255,0.6)]">{formatCurrency(total * 1.08)}</span>
                  </div>
                </div>

                <button 
                  onClick={handleCheckout}
                  className="w-full bg-slate-900 dark:bg-cyan-600 text-white py-5 rounded-xl font-bold text-lg hover:bg-indigo-600 dark:hover:bg-cyan-500 hover:shadow-lg dark:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Checkout Now
                </button>
                
                <p className="text-xs text-center text-slate-400 dark:text-slate-500 mt-6 flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  Secure checkout powered by Stripe (Mock)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
