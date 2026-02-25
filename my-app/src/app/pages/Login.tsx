import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import { Store, ArrowRight, User, Lock } from "lucide-react";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Attempt to login using the AuthContext
    const success = await login(email, password);
    
    if (success) {
      toast.success("Welcome back!");
      // Simple logic to redirect based on email content for this demo
      // In a real app, we would inspect the user object returned or state
      if (email.includes("admin")) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } else {
      toast.error("Invalid credentials. Try admin@example.com / password123");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-500">
      {/* Animated Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-500/20 dark:bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/20 dark:bg-magenta-500/20 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl dark:shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/40 dark:border-white/10 w-full max-w-md relative z-10 transition-all duration-300">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white mb-2 hover:opacity-80 transition-opacity">
            <Store className="h-8 w-8 text-indigo-600 dark:text-cyan-400" />
            <span className="font-black tracking-widest uppercase italic">
              <span className="text-indigo-600 dark:text-cyan-400">L</span>
              <span className="text-slate-900 dark:text-white">U</span>
              <span className="text-indigo-600 dark:text-cyan-400">NA</span>
            </span>
          </Link>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Sign in to continue to your account</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 dark:group-focus-within:text-cyan-400 transition-colors" />
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/30 focus:border-indigo-500 dark:focus:border-cyan-500 text-slate-900 dark:text-white placeholder:text-slate-400 transition-all outline-none"
                placeholder="admin@example.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
              <a href="#" className="text-xs font-medium text-indigo-600 dark:text-cyan-400 hover:text-indigo-500 dark:hover:text-cyan-300 transition-colors">Forgot password?</a>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 dark:group-focus-within:text-cyan-400 transition-colors" />
              <input 
                type="password" 
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/30 focus:border-indigo-500 dark:focus:border-cyan-500 text-slate-900 dark:text-white placeholder:text-slate-400 transition-all outline-none"
                placeholder="password123"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 dark:bg-cyan-600 hover:bg-indigo-700 dark:hover:bg-cyan-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-200 dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>Sign In</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/10 text-center text-sm text-slate-500 dark:text-slate-400 space-y-2">
          <p className="font-medium mb-2 uppercase tracking-wide text-xs text-slate-400 dark:text-slate-500">Demo Credentials</p>
          <div className="flex justify-center gap-4 text-xs">
            <span className="bg-slate-100 dark:bg-white/5 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10">Admin: admin@example.com</span>
            <span className="bg-slate-100 dark:bg-white/5 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10">User: user@example.com</span>
          </div>
          <p className="text-xs mt-2 opacity-70">Password: password123</p>
        </div>
      </div>
    </div>
  );
}
