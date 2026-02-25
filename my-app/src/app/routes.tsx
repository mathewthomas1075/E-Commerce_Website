import { createBrowserRouter, Outlet, Navigate } from "react-router";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Help } from "./pages/Help";
import { Cart } from "./pages/Cart";
import { Deals } from "./pages/Deals";
import { AdminDashboard } from "./pages/AdminDashboard";
import { Login } from "./pages/Login";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Toaster } from "sonner";
import { initMockDB } from "../lib/utils";

// Initialize mock DB on load
if (typeof window !== "undefined") {
  initMockDB();
}

function Layout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col font-sans text-slate-900 dark:text-white bg-slate-50 dark:bg-[#030014] transition-colors duration-500">
            <main className="flex-grow">
              <Outlet />
            </main>
            <Toaster position="top-right" expand={true} richColors theme="system" />
          </div>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

// Protected Route Component
function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "cart", Component: Cart },
      { path: "products", Component: Products },
      { path: "help", Component: Help },
      { path: "deals", Component: Deals },
      { 
        path: "admin", 
        element: (
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        ) 
      },
      { path: "login", Component: Login },
      { path: "*", Component: () => <div className="p-10 text-center dark:text-white">404 Not Found</div> },
    ],
  },
]);
