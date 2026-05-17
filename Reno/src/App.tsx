/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Store, 
  UtensilsCrossed, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Menu as MenuIcon, 
  X,
  Bell,
  Search,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import Dashboard from './components/Dashboard';
import Branches from './components/Branches';
import MenuManagement from './components/MenuManagement';
import Orders from './components/Orders';
import Customers from './components/Customers';

type View = 'dashboard' | 'branches' | 'menu' | 'orders' | 'customers' | 'stats';

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'branches', label: 'Chi nhánh', icon: Store },
    { id: 'menu', label: 'Thực đơn', icon: UtensilsCrossed },
    { id: 'orders', label: 'Đơn hàng', icon: ShoppingCart },
    { id: 'customers', label: 'Khách hàng', icon: Users },
    { id: 'stats', label: 'Thống kê', icon: BarChart3 },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'branches': return <Branches />;
      case 'menu': return <MenuManagement />;
      case 'orders': return <Orders />;
      case 'customers': return <Customers />;
      case 'stats': return <Dashboard showFullStats />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-reno-off-white overflow-hidden text-reno-dark-brown">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="relative z-30 flex flex-col bg-reno-cream border-r border-reno-brown/10 h-full transition-all duration-300 ease-in-out"
      >
        <div className="p-6 mb-8 flex items-center justify-between">
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col"
              >
                <h1 className="text-3xl font-serif font-bold text-reno-green tracking-tight">Reno Coffee</h1>
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-reno-dark-brown/50">Management System</span>
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-reno-brown/5 rounded-lg transition-colors text-reno-green"
          >
            {isSidebarOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={cn(
                "w-full flex items-center p-3 rounded-xl transition-all duration-200 group",
                activeView === item.id 
                  ? "bg-reno-green text-reno-cream shadow-lg shadow-reno-green/20" 
                  : "hover:bg-reno-brown/5 text-reno-dark-brown/70 hover:text-reno-green"
              )}
            >
              <item.icon size={22} className={cn("flex-shrink-0 transition-transform group-active:scale-90", activeView === item.id ? "text-reno-cream" : "text-reno-green")} />
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-4 font-medium"
                >
                  {item.label}
                </motion.span>
              )}
              {activeView === item.id && isSidebarOpen && (
                <motion.div layoutId="active-indicator" className="ml-auto">
                  <ChevronRight size={16} />
                </motion.div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-reno-brown/10">
          <button className="w-full flex items-center p-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors group">
            <LogOut size={22} className="flex-shrink-0 group-active:scale-95" />
            {isSidebarOpen && <span className="ml-4 font-medium italic">Đăng xuất</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full bg-reno-off-white overflow-hidden relative">
        {/* Background Accents (Reno Style) */}
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-reno-gold opacity-5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-reno-green opacity-5 blur-[80px] rounded-full" />

        {/* Header */}
        <header className="px-8 h-20 flex items-center justify-between z-20 relative">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-serif font-semibold text-reno-dark-brown">
              {navItems.find(n => n.id === activeView)?.label}
            </h2>
            <div className="hidden md:flex items-center bg-white/50 backdrop-blur-sm border border-reno-brown/10 rounded-full px-4 py-1.5 focus-within:ring-2 focus-within:ring-reno-green/20 transition-all">
              <Search size={18} className="text-reno-green/40" />
              <input 
                type="text" 
                placeholder="Tìm kiếm..." 
                className="bg-transparent border-none focus:ring-0 px-3 text-sm w-64 placeholder:text-reno-green/30"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-reno-green hover:bg-white/80 rounded-full transition-all">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-reno-gold rounded-full" />
            </button>
            <div className="flex items-center space-x-3 pl-4 border-l border-reno-brown/10">
              <div className="text-right">
                <p className="text-sm font-semibold">Admin Reno Coffee</p>
                <p className="text-[10px] uppercase tracking-wider text-reno-green/60">Quản trị viên</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-reno-green flex items-center justify-center text-reno-cream font-serif text-lg shadow-inner">
                RC
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-12 z-10 custom-scrollbar">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {renderView()}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
