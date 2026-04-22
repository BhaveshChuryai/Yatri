import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Navigation, Zap, AlertTriangle, ChevronsRight } from 'lucide-react';
import CrowdIndicator from './CrowdIndicator';

const TrainCard = ({ train, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`relative w-full rounded-2xl border p-4 transition-all duration-300 ${
        train.isAiRecommended 
          ? 'bg-surface/80 border-ember shadow-[0_0_20px_rgba(255,94,0,0.15)]' 
          : 'bg-surface/40 border-white/5 hover:border-white/10 hover:bg-surface/60'
      }`}
    >
      {/* Glow for AI Recommended */}
      {train.isAiRecommended && (
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-ember/0 via-ember/50 to-ember/0 opacity-20 blur-sm pointer-events-none" />
      )}

      {/* AI Recommender Tag */}
      {train.isAiRecommended && (
        <div className="absolute -top-3 left-4 px-3 py-0.5 rounded-full bg-gradient-to-r from-ember to-orange-500 text-[10px] font-black uppercase tracking-wider text-void shadow-[0_0_10px_rgba(255,94,0,0.5)] flex items-center gap-1">
          <Zap size={10} className="fill-void text-void" /> AI Optimal
        </div>
      )}

      <div className="flex justify-between items-start mb-3">
        {/* Time and Journey */}
        <div className="flex flex-col">
          <div className="flex items-end gap-2">
            <span className={`font-display font-black text-3xl tracking-tight leading-none ${train.delay > 0 ? 'text-crimson' : 'text-white'}`}>
              {train.actualTime}
            </span>
            {train.delay > 0 && (
              <span className="text-xs font-bold text-crimson mb-1 flex items-center gap-1 animate-pulse">
                <AlertTriangle size={12} /> {train.delay}m late
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-yatri-muted text-sm font-medium">
            <span className="text-white truncate max-w-[100px]">{train.source}</span>
            <ChevronsRight size={14} className="text-ember" />
            <span className="text-white truncate max-w-[100px]">{train.destination}</span>
          </div>
        </div>

        {/* Badges Right */}
        <div className="flex flex-col items-end gap-2">
          <CrowdIndicator level={train.crowdLevel} />
          
          <div className="flex items-center gap-1 bg-void/50 border border-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-gold uppercase tracking-wide">
            PF {train.platform}
          </div>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${
            train.line === 'Western' ? 'bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,0.5)]' :
            train.line === 'Central' ? 'bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]' :
            'bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,0.5)]'
          }`} />
          <span className="text-xs text-yatri-muted font-medium">{train.line}</span>
        </div>

        <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10 ${
          train.trainType === 'Fast' ? 'text-jade' : 'text-yatri-muted'
        }`}>
          {train.trainType}
        </span>
      </div>
    </motion.div>
  );
};

export default TrainCard;
