import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  Package, ShoppingCart, Users, CreditCard, 
  Trash2, Edit, Plus, ChevronRight, X, LayoutDashboard,
  FileText, Download, Calendar, Sun, Moon, LogOut, Store, AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { formatCurrency } from "../../lib/utils";
import { productAPI, orderAPI } from "../../lib/api";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

// Mock Data for Charts (Reports Module)
const dataByRange: Record<string, { name: string; sales: number }[]> = {
  "Last 30 Days": [
    { name: 'Jan 1-5', sales: 4000 },
    { name: 'Jan 6-10', sales: 3000 },
    { name: 'Jan 11-15', sales: 2000 },
    { name: 'Jan 16-20', sales: 2780 },
    { name: 'Jan 21-25', sales: 1890 },
    { name: 'Jan 26-30', sales: 2390 },
  ],
  "Last 3 Weeks": [
    { name: 'Week 1', sales: 12000 },
    { name: 'Week 2', sales: 15000 },
    { name: 'Week 3', sales: 11000 },
  ],
  "Last 5 Months": [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 2000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
  ],
  "Last 1 Year": [
    { name: 'Q1', sales: 12000 },
    { name: 'Q2', sales: 15000 },
    { name: 'Q3', sales: 10000 },
    { name: 'Q4', sales: 18000 },
  ],
  "Last 2 Years": [
    { name: '2024', sales: 45000 },
    { name: '2025', sales: 55000 },
  ]
};

const categoryData = [
  { name: 'Electronics', value: 400 },
  { name: 'Fashion', value: 300 },
  { name: 'Home', value: 300 },
  { name: 'Books', value: 200 },
];

const COLORS = ['#00f0ff', '#d946ef', '#8b5cf6', '#f472b6'];

export function AdminDashboard() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [timeRange, setTimeRange] = useState("Last 30 Days");
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    image: "",
    discount: "",
    features: ""
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const productsData = await productAPI.getAll();
        setProducts(productsData);
        const ordersData = await orderAPI.getUserOrders();
        setOrders(ordersData.sort((a: any, b: any) => 
          new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        ));
      } catch (error) {
        console.error("Failed to load admin data:", error);
        toast.error("Failed to load data");
      }
    };
    loadData();
  }, []);

  const confirmDelete = (id: string) => {
    setProductToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (productToDelete) {
      try {
        await productAPI.deleteProduct(productToDelete);
        const updatedProducts = await productAPI.getAll();
        setProducts(updatedProducts);
        toast.success("Product deleted successfully");
        setIsDeleteModalOpen(false);
        setProductToDelete(null);
      } catch (error) {
        console.error("Failed to delete product:", error);
        toast.error("Failed to delete product");
      }
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      description: product.description || "",
      image: product.image,
      discount: product.discount || "",
      features: product.features ? product.features.join("\n") : ""
    });
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: "",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      discount: "",
      features: ""
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      discount: formData.discount ? Number(formData.discount) : undefined,
      features: formData.features.split("\n").filter(f => f.trim() !== ""),
      rating: editingProduct ? editingProduct.rating : 5,
      reviews: editingProduct ? editingProduct.reviews : 0
    };

    try {
      if (editingProduct) {
        await productAPI.updateProduct(editingProduct._id, productData);
        toast.success("Product updated successfully");
      } else {
        await productAPI.createProduct(productData);
        toast.success("Product added successfully");
      }
      
      const updatedProducts = await productAPI.getAll();
      setProducts(updatedProducts);
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save product:", error);
      toast.error("Failed to save product");
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-slate-50 dark:bg-[#030014] transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#0a0f1c] border-r border-slate-200 dark:border-white/5 hidden md:flex flex-col">
        <div className="p-6 flex-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-cyan-400 dark:shadow-[0_0_10px_rgba(0,240,255,0.3)]">Admin Panel</h2>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-cyan-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
          <nav className="space-y-2">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "products", label: "Products", icon: Package },
              { id: "orders", label: "Orders", icon: ShoppingCart },
              { id: "reports", label: "Reports", icon: FileText },
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${activeTab === item.id 
                    ? "bg-indigo-50 text-indigo-600 dark:bg-cyan-500/10 dark:text-cyan-400 dark:shadow-[0_0_10px_rgba(0,240,255,0.2)] dark:border dark:border-cyan-500/30" 
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200"
                  }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/10 space-y-2">
            <Link 
              to="/"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200 transition-all duration-200"
            >
              <Store className="h-4 w-4" />
              Back to Store
            </Link>
            <button 
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-all duration-200"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8 bg-slate-50 dark:bg-[#030014]">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white dark:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Dashboard Overview</h1>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: "Total Sales", value: formatCurrency(2082500), icon: CreditCard, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/30", border: "dark:border-emerald-500/30" },
                { label: "Active Orders", value: orders.length.toString(), icon: ShoppingCart, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/30", border: "dark:border-amber-500/30" },
                { label: "Products", value: products.length, icon: Package, color: "text-indigo-600 dark:text-cyan-400", bg: "bg-indigo-50 dark:bg-cyan-950/30", border: "dark:border-cyan-500/30" },
                { label: "Customers", value: "1,240", icon: Users, color: "text-pink-600 dark:text-fuchsia-400", bg: "bg-pink-50 dark:bg-fuchsia-950/30", border: "dark:border-fuchsia-500/30" },
              ].map((stat, i) => (
                <div key={i} className={`bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 ${stat.border} flex items-center justify-between dark:shadow-[0_0_15px_rgba(0,0,0,0.3)]`}>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 dark:drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color} dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Section - Reports Module */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 dark:shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Monthly Revenue</h3>
                <div className="h-64 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dataByRange["Last 30 Days"]}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9'} />
                      <XAxis dataKey="name" stroke={theme === 'dark' ? '#94a3b8' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke={theme === 'dark' ? '#94a3b8' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => formatCurrency(value)} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.9)' : '#fff', 
                          borderRadius: '8px', 
                          border: theme === 'dark' ? '1px solid rgba(0, 240, 255, 0.3)' : 'none', 
                          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                          color: theme === 'dark' ? '#fff' : '#000'
                        }}
                        cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc' }}
                      />
                      <Bar dataKey="sales" fill="#00f0ff" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 dark:shadow-[0_0_15px_rgba(217,70,239,0.1)]">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Sales by Category</h3>
                <div className="h-64 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0)" />
                        ))}
                      </Pie>
                      <Tooltip 
                         contentStyle={{ 
                          backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.9)' : '#fff', 
                          borderRadius: '8px', 
                          border: theme === 'dark' ? '1px solid rgba(0, 240, 255, 0.3)' : 'none',
                          color: theme === 'dark' ? '#fff' : '#000'
                        }}
                      />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white dark:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Product Management</h1>
              <button 
                onClick={handleAdd}
                className="bg-indigo-600 dark:bg-cyan-600 hover:bg-indigo-700 dark:hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all dark:shadow-[0_0_10px_rgba(0,240,255,0.5)]"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Stock</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {products.map((product) => (
                      <tr key={product._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                          <img src={product.image} alt="" className="h-10 w-10 rounded-md object-cover bg-slate-100 dark:bg-slate-800" />
                          {product.name}
                        </td>
                        <td className="px-6 py-4">{product.category}</td>
                        <td className="px-6 py-4 text-slate-900 dark:text-cyan-300 font-medium">{formatCurrency(product.price)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            product.stock > 10 
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border dark:border-emerald-500/30' 
                              : product.stock > 0 
                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 dark:border dark:border-amber-500/30' 
                                : 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400 dark:border dark:border-red-500/30'
                          }`}>
                            {product.stock} in stock
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => handleEdit(product)}
                              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => confirmDelete(product._id)}
                              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ... (Orders and Reports tabs remain same) ... */}
        {activeTab === "orders" && (
           <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white dark:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Recent Orders</h1>
            
            <div className="bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="px-6 py-4">Order ID</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Items</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {orders.length > 0 ? orders.map((order) => (
                      <tr key={order._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{order._id}</td>
                        <td className="px-6 py-4">{order.userId}</td>
                        <td className="px-6 py-4">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</td>
                        <td className="px-6 py-4">{order.items?.length || 0}</td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-cyan-300">{formatCurrency(order.totalAmount || 0)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border dark:border-emerald-500/30' :
                            order.status === 'Processing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-400 dark:border dark:border-blue-500/30' :
                            order.status === 'Shipped' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400 dark:border dark:border-amber-500/30' :
                            'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-400 dark:border dark:border-red-500/30'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                          No orders found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reports" && (
           <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white dark:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Sales Reports</h1>
              <div className="flex gap-2">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 dark:text-cyan-400 pointer-events-none" />
                  <select 
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="appearance-none pl-10 pr-8 py-2 text-sm font-medium text-slate-600 dark:text-cyan-300 bg-white dark:bg-slate-900 border border-slate-300 dark:border-cyan-500/50 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 cursor-pointer outline-none dark:shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                  >
                    <option>Last 30 Days</option>
                    <option>Last 3 Weeks</option>
                    <option>Last 5 Months</option>
                    <option>Last 1 Year</option>
                    <option>Last 2 Years</option>
                  </select>
                  <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-cyan-600 pointer-events-none rotate-90" />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 dark:bg-cyan-600 rounded-lg hover:bg-indigo-700 dark:hover:bg-cyan-500 transition-all dark:shadow-[0_0_10px_rgba(0,240,255,0.5)]">
                  <Download className="h-4 w-4" />
                  Export CSV
                </button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 dark:shadow-[0_0_15px_rgba(0,240,255,0.1)]">
               <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Revenue Trend</h3>
               <div className="h-80 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dataByRange[timeRange] || dataByRange["Last 30 Days"]}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9'} />
                      <XAxis dataKey="name" stroke={theme === 'dark' ? '#94a3b8' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke={theme === 'dark' ? '#94a3b8' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => formatCurrency(value)} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.9)' : '#fff', 
                          borderRadius: '8px', 
                          border: theme === 'dark' ? '1px solid rgba(0, 240, 255, 0.3)' : 'none', 
                          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                          color: theme === 'dark' ? '#fff' : '#000'
                        }}
                        cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc' }}
                      />
                      <Bar dataKey="sales" fill="#818cf8" className="dark:fill-[#00f0ff]" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
           </div>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#0f0a2a] rounded-xl shadow-xl w-full max-w-lg overflow-hidden border dark:border-cyan-500/30 dark:shadow-[0_0_20px_rgba(0,240,255,0.2)] max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-white/10 shrink-0">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all"
                      placeholder="Product Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Category</label>
                    <input 
                      required
                      type="text" 
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all"
                      placeholder="Electronics"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Price (₹)</label>
                    <input 
                      required
                      type="number" 
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Stock</label>
                    <input 
                      required
                      type="number" 
                      min="0"
                      value={formData.stock}
                      onChange={e => setFormData({...formData, stock: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Image URL</label>
                  <input 
                    required
                    type="url" 
                    value={formData.image}
                    onChange={e => setFormData({...formData, image: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.image && (
                     <div className="h-20 w-20 rounded-md overflow-hidden bg-slate-100 dark:bg-black/50 border border-slate-200 dark:border-white/10 mt-2">
                       <img src={formData.image} className="w-full h-full object-cover" alt="Preview" onError={(e) => (e.currentTarget.style.display = 'none')} />
                     </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all resize-none"
                    placeholder="Product details..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Discount (%)</label>
                      <input 
                        type="number" 
                        min="0"
                        max="100"
                        value={formData.discount}
                        onChange={e => setFormData({...formData, discount: e.target.value})}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all"
                        placeholder="Optional"
                      />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Features (One per line)</label>
                     <textarea 
                       rows={3}
                       value={formData.features}
                       onChange={e => setFormData({...formData, features: e.target.value})}
                       className="w-full px-3 py-2 border border-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-500/50 focus:border-indigo-500 dark:focus:border-cyan-500 transition-all resize-none"
                       placeholder="Long battery life&#10;Water resistant"
                     />
                   </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/10">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 dark:bg-cyan-600 hover:bg-indigo-700 dark:hover:bg-cyan-500 rounded-lg transition-all dark:shadow-[0_0_10px_rgba(0,240,255,0.3)]"
                  >
                    {editingProduct ? "Update Product" : "Add Product"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.9 }}
               className="bg-white dark:bg-[#0f0a2a] p-6 rounded-xl shadow-2xl max-w-sm w-full border border-slate-200 dark:border-red-500/30 dark:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
             >
               <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4 text-red-600 dark:text-red-500">
                 <AlertTriangle className="w-6 h-6" />
               </div>
               <h3 className="text-xl font-bold text-center text-slate-900 dark:text-white mb-2">Delete Product?</h3>
               <p className="text-center text-slate-500 dark:text-slate-400 mb-6 text-sm">
                 This action cannot be undone. This product will be permanently removed from the database.
               </p>
               <div className="flex gap-3">
                 <button 
                   onClick={() => setIsDeleteModalOpen(false)}
                   className="flex-1 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                 >
                   Cancel
                 </button>
                 <button 
                   onClick={handleDelete}
                   className="flex-1 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-lg shadow-red-500/20 transition-all"
                 >
                   Delete
                 </button>
               </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
