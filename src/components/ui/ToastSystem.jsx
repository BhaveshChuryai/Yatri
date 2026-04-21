import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../../context/ToastContext';
import { X, Info, AlertTriangle, CheckCircle, Bell, Award } from 'lucide-react';

/**
 * Stacked Toast Notification System
 */
const ToastSystem = () => {
  const { toasts, removeToast } = useToast();

  const getIcon = (type) => {
    switch (type) {
      case 'reward': return <Award className="text-gold" />;
      case 'delay': return <AlertTriangle className="text-red-500" />;
      case 'warning': return <AlertTriangle className="text-ember" />;
      case 'success': return <CheckCircle className="text-jade" />;
      case 'info': return <Info className="text-blue-400" />;
      default: return <Bell className="text-white" />;
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'reward': return 'border-gold/30';
      case 'delay': return 'border-red-500/30';
      case 'success': return 'border-jade/30';
      default: return 'border-white/10';
    }
  };

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] w-full max-w-md px-4 flex flex-col items-center gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`glass p-4 w-full flex items-start gap-4 border-l-4 ${getBorderColor(toast.type)} shadow-2xl relative overflow-hidden`}
          >
            <div className="mt-1">{getIcon(toast.type)}</div>
            <div className="flex-1 min-w-0">
              <h4 className="font-display font-bold text-lg leading-tight uppercase tracking-wider">
                {toast.title}
              </h4>
              <p className="text-sm text-yatri-muted leading-tight mt-1">
                {toast.message}
              </p>
            </div>
            <button 
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={16} className="text-white/40" />
            </button>

            {/* Progress Bar */}
            {toast.duration !== Infinity && (
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: toast.duration / 1000, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-0.5 bg-white/20"
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastSystem;
