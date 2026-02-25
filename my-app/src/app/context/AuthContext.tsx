import { createContext, useContext, useEffect, useState } from "react";
import { userAPI } from "../../lib/api";
import { toast } from "sonner";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for persisted user session
    const savedUser = localStorage.getItem("user_session");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (e) {
        localStorage.removeItem("user_session");
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Call real API
      const response = await userAPI.login({ email, password });
      
      if (response && response.token) {
        // Store token
        localStorage.setItem("authToken", response.token);
        
        // Store user info
        const userData = {
          _id: response.user._id,
          name: response.user.name,
          email: response.user.email,
          role: response.user.role || "user"
        };
        
        setUser(userData);
        localStorage.setItem("user_session", JSON.stringify(userData));
        toast.success("Login successful!");
        return true;
      }
      return false;
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed. Try admin@example.com");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user_session");
    localStorage.removeItem("authToken");
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        login, 
        logout, 
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin"
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
