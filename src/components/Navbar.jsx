import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './ui/Logo';
import PointsCounter from './rewards/PointsCounter';
import { motion } from 'framer-motion';

/**
 * Premium Navbar with Points Display
 */
const Navbar = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isSplash = location.pathname === '/';

  if (isSplash) return null;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all ${isAuthPage ? 'bg-transparent' : 'glass !rounded-none border-b'}`}>
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link to="/home">
          <Logo size="sm" />
        </Link>

        {isAuthenticated && !isAuthPage && (
          <div className="flex items-center gap-4">
            <PointsCounter />
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full border border-white/10 glass flex items-center justify-center text-white/40 overflow-hidden"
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
