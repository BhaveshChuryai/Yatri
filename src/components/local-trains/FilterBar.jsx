import React from 'react';
import { motion } from 'framer-motion';

const FilterBar = ({ filters, setFilters }) => {
  const lines = ['All', 'Western', 'Central', 'Harbour'];
  const types = ['All', 'Fast', 'Slow'];

  return (
    <div className="flex flex-col gap-4 w-full mb-6 relative z-10">
      
      {/* Line Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {lines.map((line) => {
          const isActive = filters.line === line;
          return (
            <button
              key={line}
              onClick={() => setFilters(prev => ({ ...prev, line }))}
              className={`relative px-5 py-2 rounded-xl text-sm font-display font-bold whitespace-nowrap transition-all duration-300 ${
                isActive 
                  ? 'text-void bg-ember shadow-[0_0_15px_rgba(255,94,0,0.4)]' 
                  : 'text-yatri-muted bg-surface border border-white/5 hover:bg-white/5'
              }`}
            >
              {line}
              {isActive && (
                <motion.div 
                  layoutId="lineFilterTab" 
                  className="absolute inset-0 bg-ember rounded-xl -z-10 blur-sm opacity-50"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Type Filter */}
      <div className="flex items-center gap-2 bg-surface p-1 rounded-xl w-max border border-white/5">
        {types.map((type) => {
          const isActive = filters.type === type;
          return (
            <button
              key={type}
              onClick={() => setFilters(prev => ({ ...prev, type }))}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${
                isActive
                  ? 'bg-void text-gold border border-gold/30 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                  : 'text-yatri-muted hover:text-white'
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

    </div>
  );
};

export default FilterBar;
