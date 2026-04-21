import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring, useTransform, motion } from 'framer-motion';

/**
 * Animated Count-up Number
 */
const AnimatedNumber = ({ value, duration = 1.5, prefix = '', suffix = '', decimals = 0 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return prefix + latest.toFixed(decimals) + suffix;
  });

  useEffect(() => {
    count.set(value);
  }, [value, count]);

  return <motion.span className="font-mono">{rounded}</motion.span>;
};

export default AnimatedNumber;
