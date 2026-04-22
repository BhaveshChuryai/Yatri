import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Train } from 'lucide-react';
import Logo from './ui/Logo';
import PointsCounter from './rewards/PointsCounter';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Premium Navbar with Underline Animations
 */
const Navbar = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isSplash = location.pathname === '/';

  if (isSplash) return null;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 transition-all duration-300 ${isAuthPage ? 'bg-transparent' : 'bg-[#07070F]/80 backdrop-blur-xl border-b border-white/5 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
        
        {/* Left Side: Logo and Navigation Links */}
        <div className="flex items-center gap-6 md:gap-10">
          <Link to="/home" className="flex items-center group relative overflow-hidden mt-1">
             <Logo size="sm" />
          </Link>

          {isAuthenticated && !isAuthPage && (
            <div className="hidden md:flex items-center gap-8 h-full min-h-[50px]">
              <Link to="/local-trains" className="relative h-full flex items-center gap-2 text-yatri-muted hover:text-white transition-colors font-bold text-sm group">
                <Train size={16} className="group-hover:-translate-y-0.5 transition-transform" />
                <span>Local Trains</span>
                {location.pathname === '/local-trains' ? (
                  <motion.div layoutId="navUnderline" className="absolute bottom-1 left-0 right-0 h-0.5 bg-ember rounded-t-full shadow-[0_-2px_10px_rgba(255,106,0,0.5)]" />
                ) : (
                  <div className="absolute bottom-1 left-1/2 right-1/2 h-0.5 bg-ember/50 rounded-t-full opacity-0 group-hover:left-0 group-hover:right-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none" />
                )}
              </Link>
            </div>
          )}
        </div>

        {/* Right Side: Points and Profile */}
        {isAuthenticated && !isAuthPage && (
          <div className="flex items-center gap-3 md:gap-5">
            <PointsCounter />
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-white/10 glass flex items-center justify-center text-white/40 overflow-hidden cursor-pointer hover:border-ember/50 transition-colors shadow-lg"
            >
              <img 
                src="https://api.dicebear.com/7.x/bottts/svg?seed=yatri&backgroundColor=07070f" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
