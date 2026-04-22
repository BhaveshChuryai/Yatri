import { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { JourneyProvider } from './context/JourneyContext';
import { RewardsProvider } from './context/RewardsContext';
import { ToastProvider } from './context/ToastContext';
import { SimulationProvider } from './context/SimulationContext';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const RoutesPage = lazy(() => import('./pages/Routes'));
const Alerts = lazy(() => import('./pages/Alerts'));
const CrowdInput = lazy(() => import('./pages/CrowdInput'));
const Profile = lazy(() => import('./pages/Profile'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const SplashScreen = lazy(() => import('./pages/SplashScreen'));
const LocalTrains = lazy(() => import('./pages/LocalTrains'));

import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import ToastSystem from './components/ui/ToastSystem';
import Logo from './components/ui/Logo';
import { motion, AnimatePresence } from 'framer-motion';
import { Power } from 'lucide-react';

/**
 * Simplified Static App Loader
 * Aligned with the Absolute Black & Gold theme
 */
/**
 * Simplified Static App Loader
 * Aligned with the Absolute Black & Gold theme
 */
const AppLoader = ({ onComplete }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // 1.5s to show 'Syncing' pulse
    const readyTimer = setTimeout(() => setIsReady(true), 1500);
    // 3.0s to automatically trigger completion for better UX
    const doneTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 3200);

    return () => {
      clearTimeout(readyTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-void z-[600] flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        <Logo size="lg" />
        
        <div className="mt-16 w-full flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <p className="font-mono text-[10px] text-gold uppercase tracking-[0.5em] animate-pulse">
              {isReady ? "System Synchronized" : "Establishing Link..."}
            </p>
            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: isReady ? '100%' : '60%' }}
                transition={{ duration: 1.5 }}
                className="h-full bg-gradient-to-r from-gold to-ember shadow-[0_0_10px_rgba(255,106,0,0.5)]"
              />
            </div>
          </div>

          <AnimatePresence>
            {isReady && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 text-gold/60"
              >
                <div className="w-2 h-2 rounded-full bg-gold animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Entering Neural Interface...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();
  if (loading) return <AppLoader />;
  if (!user && !isAuthenticated) return <Navigate to="/login" />;
  return children;
};

// Reusable Loading Fallback
const LoadingFallback = () => (
  <div className="fixed inset-0 bg-void z-50 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-white/5 border-t-gold rounded-full animate-spin" />
      <p className="text-[10px] font-mono text-gold/40 uppercase tracking-[0.4em] animate-pulse">Syncing Vector Grids...</p>
    </div>
  </div>
);

const AppInner = () => {
  const { loading } = useAuth();
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <Router>
      <div className="relative min-h-screen bg-void text-yatri-text font-body selection:bg-gold/30 selection:text-white overflow-x-hidden">
        <AnimatePresence mode="wait">
          {!bootComplete ? (
            <motion.div key="loader" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <AppLoader onComplete={() => setBootComplete(true)} />
            </motion.div>
          ) : (
            <motion.div 
              key="app-root" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <Navbar />
              <main className="max-w-7xl mx-auto pt-20">
                <Suspense fallback={<LoadingFallback />}>
                  <Routes>
                    <Route path="/" element={<SplashScreen />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    
                    <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="/routes" element={<ProtectedRoute><RoutesPage /></ProtectedRoute>} />
                    <Route path="/local-trains" element={<ProtectedRoute><LocalTrains /></ProtectedRoute>} />
                    <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
                    <Route path="/crowd-input" element={<ProtectedRoute><CrowdInput /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  </Routes>
                </Suspense>
              </main>
              <BottomNav />
              <ToastSystem />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <RewardsProvider>
          <JourneyProvider>
            <SimulationProvider>
              <AppInner />
            </SimulationProvider>
          </JourneyProvider>
        </RewardsProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
