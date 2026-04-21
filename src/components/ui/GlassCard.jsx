import { motion } from 'framer-motion';

/**
 * Reusable Glassmorphism Card
 */
const GlassCard = ({ children, className = '', hover = false, glow = false, onClick }) => {
  const baseClasses = `glass p-6 ${className} ${onClick ? 'cursor-pointer' : ''}`;
  const hoverClasses = hover ? 'glass-hover transition-all duration-300' : '';
  const glowClasses = glow ? 'ember-glow' : '';

  return (
    <motion.div
      whileHover={hover ? { scale: 1.01 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} ${glowClasses}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
