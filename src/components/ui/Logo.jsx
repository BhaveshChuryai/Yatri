import { motion } from 'framer-motion';

/**
 * YATRI Official Image Logo
 */
const Logo = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-40 h-40',
    xl: 'w-64 h-64'
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      {/* 
        IMPORTANT: The user must place their uploaded logo 
        as "yatri-logo.jpeg" inside the "public" folder.
      */}
      <div className={`${s} relative rounded-full bg-white flex items-center justify-center p-1 shadow-[0_0_30px_rgba(212,175,55,0.3)] border-2 border-gold`}>
        <img 
          src="/yatri-logo.jpeg" 
          alt="YATRI Safar Simplified" 
          className="w-full h-full object-contain mix-blend-multiply rounded-full" 
          onError={(e) => {
            e.target.onerror = null;
            // Trying .jpg as a fallback just in case
            e.target.src = "/yatri-logo.jpg";
            e.target.onerror = (err) => {
                err.target.parentElement.innerHTML = '<div class="text-[8px] text-black text-center font-bold">Please add yatri-logo.jpeg to public folder</div>';
            }
          }}
        />
      </div>
    </div>
  );
};

export default Logo;
