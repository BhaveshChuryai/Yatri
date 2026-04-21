import { Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '../ui/Logo';

/**
 * Pro Dashboard Top Header
 * Features integrated search as seen in screenshot
 */
const DashboardHeader = ({ onSearch }) => {
  return (
    <header className="h-20 fixed top-0 left-0 right-0 z-[100] glass-pro border-b border-white/5 px-8 flex items-center justify-between">
      <div className="flex items-center gap-12">
        <Logo size="sm" animated={false} />
        
        <nav className="hidden md:flex items-center gap-8">
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-ember border-b-2 border-ember pb-1 transform scale-105 transition-all">Dashboard</button>
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-yatri-muted hover:text-white transition-colors">History</button>
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-yatri-muted hover:text-white transition-colors">Network</button>
        </nav>
      </div>

      <div className="flex items-center gap-6">
        {/* Integrated Find Routes Search Bar */}
        <div className="relative group flex items-center h-11 w-80 bg-white/5 rounded-2xl border border-white/10 px-4 focus-within:border-ember/50 transition-all">
          <Search size={16} className="text-yatri-muted group-focus-within:text-ember" />
          <input 
            type="text" 
            placeholder="Search Stations..."
            className="flex-1 bg-transparent border-none outline-none text-xs text-white px-3 font-body placeholder:text-yatri-muted"
          />
          
          <button 
            onClick={onSearch}
            className="absolute right-1 top-1 bottom-1 px-4 btn-primary rounded-xl flex items-center gap-2"
          >
            <Sparkles size={12} className="text-white fill-white" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Find Routes</span>
          </button>
        </div>

        {/* Profile / Notifications placeholder */}
        <div className="flex items-center gap-3 ml-4">
          <div className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center p-1 overflow-hidden">
            <img 
              src="https://api.dicebear.com/7.x/bottts/svg?seed=yatri-pro&backgroundColor=0c0c0c" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
