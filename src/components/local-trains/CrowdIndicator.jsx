import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

const CrowdIndicator = ({ level }) => {
  let color = '';
  let shadow = '';
  let animation = {};
  
  switch (level) {
    case 'High':
      color = 'bg-crimson border-crimson/50 text-white';
      shadow = 'shadow-[0_0_15px_rgba(255,61,0,0.6)]';
      animation = {
        animate: { x: [-2, 2, -2, 2, 0] },
        transition: { duration: 0.5, repeat: Infinity, repeatDelay: 3 }
      };
      break;
    case 'Medium':
      color = 'bg-gold-muted border-gold/50 text-void';
      shadow = 'shadow-[0_0_10px_rgba(252,211,77,0.4)]';
      animation = {
        animate: { y: [0, -3, 0] },
        transition: { duration: 1, repeat: Infinity, repeatDelay: 2 }
      };
      break;
    case 'Low':
    default:
      color = 'bg-jade/20 border-jade/50 text-jade';
      shadow = 'shadow-[0_0_10px_rgba(0,230,118,0.3)]';
      animation = {
        animate: { scale: [1, 1.05, 1] },
        transition: { duration: 2, repeat: Infinity }
      };
      break;
  }

  return (
    <motion.div 
      {...animation}
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold tracking-wide ${color} ${shadow}`}
    >
      <Users size={12} className={level === 'Medium' ? 'text-void' : 'text-current'} />
      {level}
    </motion.div>
  );
};

export default CrowdIndicator;
