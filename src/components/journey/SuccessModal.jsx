import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Navigation, Eye, ArrowLeft, Ticket } from 'lucide-react';
import ConfettiCanvas from '../ui/ConfettiCanvas';

const SuccessModal = ({ isOpen, onClose, route }) => {
  if (!isOpen) return null;

  const ticketId = `YTR-${Math.floor(Math.random() * 900000) + 100000}`;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-void/80 backdrop-blur-xl p-6"
      >
        <ConfettiCanvas />

        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-sm rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#141428] to-void p-8 shadow-[0_0_50px_rgba(255,106,0,0.2)]"
        >
          {/* Animated Glow Edges */}
          <motion.div 
            animate={{ 
              boxShadow: [
                'inset 0 0 0px rgba(255,106,0,0)', 
                'inset 0 0 20px rgba(255,106,0,0.5)', 
                'inset 0 0 0px rgba(255,106,0,0)'
              ] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-[2rem] pointer-events-none"
          />

          <div className="flex flex-col items-center text-center">
            {/* Draw checkmark animation */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
              className="w-20 h-20 bg-jade/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,230,118,0.3)]"
            >
              <CheckCircle size={40} className="text-jade" />
            </motion.div>

            <h2 className="text-2xl font-display font-black text-white px-4 mb-2">
              Hurray! Your journey is booked 🎉
            </h2>
            <p className="text-sm text-yatri-muted mb-8">Get ready to depart soon.</p>

            {/* Ticket Card Component */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <Ticket size={80} className="text-ember -rotate-12" />
              </div>
              
              <div className="relative z-10 flex flex-col gap-4">
                <div>
                  <p className="text-[10px] text-yatri-muted uppercase tracking-widest font-bold">Ticket ID</p>
                  <p className="font-mono text-gold font-bold tracking-wider">{ticketId}</p>
                </div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-yatri-muted uppercase tracking-widest font-bold">Route</p>
                    <p className="font-bold text-white text-sm">{route?.name || 'Metro + Walk'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-yatri-muted uppercase tracking-widest font-bold">Est. Fare</p>
                    <p className="font-display font-black text-white text-xl">₹{route?.totalFare || '45'}</p>
                  </div>
                </div>

                <div className="flex justify-between items-end pt-3 border-t border-white/10">
                  <div>
                    <p className="text-[10px] text-yatri-muted uppercase tracking-widest font-bold flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-ember animate-pulse"/> Departs In</p>
                    <p className="font-bold text-ember text-sm">4 mins</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-yatri-muted uppercase tracking-widest font-bold">Duration</p>
                    <p className="font-bold text-white text-sm">{route?.totalTime || '32'} min</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 w-full">
              <button className="w-full btn-primary py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 group">
                <Eye size={18} />
                View Ticket
              </button>
              <button className="w-full py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-colors">
                <Navigation size={18} />
                Track Live Journey
              </button>
              <button 
                onClick={onClose}
                className="w-full py-3 text-yatri-muted hover:text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1 transition-colors mt-2"
              >
                <ArrowLeft size={14} />
                Back to Dashboard
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SuccessModal;
