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
const AppLoader = ({ onComplete }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-void z-[600] flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        <Logo size="lg" showText={false} />
        
        <div className="mt-16 w-full flex flex-col items-center gap-8">
          <p className="font-mono text-[10px] text-gold uppercase tracking-[0.5em] animate-pulse">
            {isReady ? "System Synchronized" : "Establishing Link..."}
          </p>

          <AnimatePresence>
            {isReady && (
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={onComplete}
                className="w-full h-16 bg-gradient-to-r from-gold to-ember rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.2)] active:scale-95 transition-transform"
              >
                <Power size={20} className="text-void fill-void" />
                <span className="font-display font-black text-xl text-void uppercase tracking-tight">Enter Yatri</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();
  if (loading) return <AppLoader onComplete={() => {}} />;
  if (!user && !isAuthenticated) return <Navigate to="/login" />;
  return children;
};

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
                <Suspense fallback={<div className="h-screen bg-void" />}>
                  <Routes>
                    <Route path="/" element={<SplashScreen />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    
                    <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="/routes" element={<ProtectedRoute><RoutesPage /></ProtectedRoute>} />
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
