import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Mail, Phone, MessageSquare, Shield, FileText, HelpCircle } from "lucide-react";

export function Help() {
  const [openSection, setOpenSection] = useState<string | null>("general");

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const faqs = [
    {
      id: "general",
      question: "How do I track my order?",
      answer: "Once your order ships, you will receive a tracking link via email. You can also log in to your account and view order status in the dashboard."
    },
    {
      id: "returns",
      question: "What is the return policy?",
      answer: "We accept returns within 30 days of purchase for most items in new condition. Digital products and software licenses are non-refundable."
    },
    {
      id: "shipping",
      question: "Do you ship internationally?",
      answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location."
    },
    {
      id: "payment",
      question: "What payment methods are accepted?",
      answer: "We accept all major credit cards, PayPal, and select cryptocurrency payments (Bitcoin, Ethereum)."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050b14] relative text-slate-900 dark:text-white font-sans overflow-hidden transition-colors duration-300">
      {/* Dynamic Background */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center opacity-70 dark:opacity-40 pointer-events-none transition-opacity duration-300"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')` }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-slate-50/90 via-slate-50/20 to-transparent dark:from-[#050b14]/90 dark:via-[#050b14]/50 dark:to-transparent pointer-events-none transition-colors duration-300 backdrop-blur-[1px]" />

      {/* Main Glass Container */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <div className="mb-8">
          <Navbar />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto w-full"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400">
                Support Center
              </span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Need assistance? browse our guidelines, FAQs, or contact our support team directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-900/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="font-bold mb-2">Live Chat</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Chat with our AI or a human agent.</p>
              <button className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 hover:underline">Start Chat</button>
            </div>

            <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 text-center hover:border-purple-500/50 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-bold mb-2">Email Support</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Response within 24 hours.</p>
              <a href="mailto:support@luna.com" className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 hover:underline">support@luna.com</a>
            </div>

            <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 text-center hover:border-emerald-500/50 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="font-bold mb-2">Phone Support</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Mon-Fri, 9am - 5pm EST.</p>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">+1 (800) 123-4567</span>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-lg">
            <div className="p-6 border-b border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-500" />
                Frequently Asked Questions
              </h2>
            </div>
            
            <div className="divide-y divide-slate-200 dark:divide-white/10">
              {faqs.map((faq) => (
                <div key={faq.id} className="group">
                  <button
                    onClick={() => toggleSection(faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <span className="font-medium text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {faq.question}
                    </span>
                    {openSection === faq.id ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  {openSection === faq.id && (
                    <div className="px-6 pb-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors cursor-pointer">
              <div className="flex items-center gap-4 mb-2">
                <FileText className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                <h3 className="font-bold">Terms of Service</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Read our terms and conditions regarding use of our platform.</p>
            </div>

            <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors cursor-pointer">
              <div className="flex items-center gap-4 mb-2">
                <Shield className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                <h3 className="font-bold">Privacy Policy</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Learn how we protect and process your personal data.</p>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
