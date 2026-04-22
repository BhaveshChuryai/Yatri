import { Link, useLocation } from 'react-router-dom';
import { Home, Navigation, Users, Bell, User, Plus, Train } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Premium Mobile Bottom Navigation
 */
const BottomNav = () => {
  const location = useLocation();
  const path = location.pathname;

  const isAuthPage = path === '/login' || path === '/signup';
  const isSplash = path === '/';

  if (isAuthPage || isSplash) return null;

  const navItems = [
    { label: 'Home', icon: Home, path: '/home' },
    { label: 'Trains', icon: Train, path: '/local-trains' },
    { label: 'Routes', icon: Navigation, path: '/routes' },
    { label: 'Report', icon: Users, path: '/crowd-input' }, // This will be the center action on mobile ideally
    { label: 'Alerts', icon: Bell, path: '/alerts', badge: true },
    { label: 'Profile', icon: User, path: '/profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-20 px-6 pb-4">
      <div className="h-full max-w-lg mx-auto glass border border-white/10 rounded-2xl flex items-center justify-around relative px-2 shadow-2xl">
        {navItems.map((item) => {
          const isActive = path === item.path;
          
          return (
            <Link 
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center w-12 h-12"
            >
              <motion.div
                animate={isActive ? { scale: 1.2, y: -4 } : { scale: 1, y: 0 }}
                className={`${isActive ? 'text-ember' : 'text-yatri-muted'} transition-colors duration-300`}
              >
                <item.icon size={22} className={isActive ? 'fill-ember/10' : ''} />
              </motion.div>
              
              {isActive && (
                <motion.div 
                  layoutId="nav-glow"
                  className="absolute -bottom-1 w-1 h-1 rounded-full bg-ember shadow-[0_0_8px_rgba(234,88,12,0.8)]"
                />
              )}

              {item.badge && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-crimson border border-void shadow-[0_0_5px_rgba(185,28,28,0.5)]" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
