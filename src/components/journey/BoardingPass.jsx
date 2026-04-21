import { motion } from 'framer-motion';
import { Share2, Navigation, CheckCircle2, QrCode, Download, ArrowRight } from 'lucide-react';
import ConfettiCanvas from '../ui/ConfettiCanvas';
import GlassCard from '../ui/GlassCard';
import AnimatedNumber from '../ui/AnimatedNumber';

/**
 * Cinematic Boarding Pass / Ticket Interface
 */
const BoardingPass = ({ route, src, dst, departTime, pointsEarned, onClose }) => {
  const journeyId = `YTR-${Math.floor(10000 + Math.random() * 90000)}`;
  
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-void/90 backdrop-blur-xl"
        onClick={onClose}
      />
      
      <ConfettiCanvas />
      
      <motion.div
        initial={{ scale: 0.9, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 50, opacity: 0 }}
        className="relative w-full max-w-sm"
      >
        <div className="bg-surface border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-crimson to-ember p-6 pb-12 flex justify-between items-center text-white">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono tracking-widest uppercase opacity-60">Boarding Pass</span>
              <h2 className="font-display font-bold text-2xl tracking-tight">YATRI</h2>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-mono opacity-60 uppercase">Class</p>
              <p className="font-display font-bold">SMART</p>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="relative bg-surface p-6 -mt-6 rounded-t-3xl border-t border-white/10">
            {/* Source to Destination */}
            <div className="flex justify-between items-center mb-8">
              <div className="flex flex-col">
                <span className="text-4xl font-display font-bold text-white uppercase tracking-tighter">{src.slice(0, 3)}</span>
                <span className="text-xs text-yatri-muted mt-1 uppercase tracking-wider">{src}</span>
              </div>
              <div className="flex flex-col items-center flex-1 px-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="h-0.5 bg-white/10 relative"
                >
                  <motion.div 
                    animate={{ left: '100%' }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(234,88,12,1)]"
                  />
                </motion.div>
                <ArrowRight size={14} className="text-yatri-muted mt-2" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-4xl font-display font-bold text-white uppercase tracking-tighter">{dst.slice(0, 3)}</span>
                <span className="text-xs text-yatri-muted mt-1 uppercase tracking-wider text-right">{dst}</span>
              </div>
            </div>

            {/* Travel Details */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
              <div>
                <p className="text-[10px] font-mono text-yatri-muted uppercase mb-1">Departure</p>
                <p className="font-display font-bold text-white text-lg">08:15 AM</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-mono text-yatri-muted uppercase mb-1">Duration</p>
                <p className="font-display font-bold text-white text-lg">{route.totalTime} min</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-yatri-muted uppercase mb-1">Fare Paid</p>
                <p className="font-display font-bold text-jade text-lg">₹ {route.totalFare}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-mono text-yatri-muted uppercase mb-1">Impact</p>
                <p className="font-display font-bold text-emerald-400 text-lg">🌿 {route.totalCo2} kg</p>
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-1 my-8">
              <div className="w-4 h-4 rounded-full bg-void -ml-8" />
              <div className="flex-1 border-t-2 border-dashed border-white/10" />
              <div className="w-4 h-4 rounded-full bg-void -mr-8" />
            </div>

            {/* QR Section */}
            <div className="flex items-center justify-between">
              <div className="w-24 h-24 bg-white p-2 rounded-xl">
                <QrCode size="100%" className="text-void" />
              </div>
              <div className="text-right max-w-[140px]">
                <p className="text-[10px] font-mono text-yatri-muted uppercase leading-tight mb-1">Registration ID</p>
                <p className="font-mono text-xs text-white break-all mb-2">{journeyId}</p>
                <div className="flex items-center gap-1 justify-end text-gold font-bold">
                  <span className="text-xl">+</span>
                  <AnimatedNumber value={pointsEarned} suffix=" ✦" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <button className="w-full h-14 bg-ember text-white rounded-2xl font-display font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-ember/20 active:scale-95 transition-transform">
            <Navigation size={20} />
            Start Navigation
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button className="h-14 glass text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-white/5 active:scale-95 transition-transform uppercase tracking-wider">
              <Share2 size={16} />
              Share
            </button>
            <button 
              onClick={onClose}
              className="h-14 glass text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-white/5 active:scale-95 transition-transform uppercase tracking-wider"
            >
              <Download size={16} />
              Save
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BoardingPass;
