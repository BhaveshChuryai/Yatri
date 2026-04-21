import { motion } from 'framer-motion';

/**
 * Shimmering Skeleton Loader
 */
const SkeletonLoader = ({ count = 3, type = 'route-card' }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div 
          key={i} 
          className="glass p-6 w-full animate-shimmer"
          style={{
            background: 'linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)',
            backgroundSize: '200% 100%'
          }}
        >
          <div className="h-6 w-3/4 bg-white/5 rounded mb-4" />
          <div className="h-10 w-full bg-white/5 rounded mb-4" />
          <div className="grid grid-cols-3 gap-4">
            <div className="h-8 bg-white/5 rounded" />
            <div className="h-8 bg-white/5 rounded" />
            <div className="h-8 bg-white/5 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
