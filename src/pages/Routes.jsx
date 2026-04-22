import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useJourney } from '../context/JourneyContext';
import { useRewards } from '../context/RewardsContext';
import { useToast } from '../context/ToastContext';
import { generateRoutes } from '../lib/routeEngine';

// Components
import RouteCard from '../components/journey/RouteCard';
import SuccessModal from '../components/journey/SuccessModal';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import MonsoonInsight from '../components/dashboard/MonsoonInsight';
import RouteComparisonChart from '../components/dashboard/RouteComparisonChart';
import StatCard from '../components/dashboard/StatCard';
import YatriAISuggest from '../components/dashboard/YatriAISuggest';

import { 
  Award,
  Cpu,
  TrendingDown,
  Navigation,
  Sparkles
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';

const Routes = () => {
  const navigate = useNavigate();
  const { source, destination } = useJourney();
  const { addToast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [routes, setRoutes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [preference, setPreference] = useState('fastest');
  
  // Success Modal State
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  useEffect(() => {
    // If no route context, we wait 2 seconds before showing the 'Missing Context' UI
    // to prevent flickering during quick loads.
    const timer = setTimeout(() => {
      if (!source || !destination) {
          setLoading(false);
      }
    }, 1000);

    if (!source || !destination) return () => clearTimeout(timer);

    setLoading(true);
    // Simulate engine processing
    const searchTimer = setTimeout(() => {
      const generated = generateRoutes(source, destination, null, preference);
      // Give AI label to first route
      if(generated.length > 0) generated[0].yatriPick = true;
      
      setRoutes(generated);
      setSelectedId(generated[0]?.id);
      setLoading(false);
    }, 1200);

    return () => {
      clearTimeout(timer);
      clearTimeout(searchTimer);
    };
  }, [source, destination, preference, navigate]);

  const selectedRoute = routes.find(r => r.id === selectedId) || (routes.length > 0 ? routes[0] : null);
  const topRoute = routes[0];
  const alternativeRoutes = routes.slice(1);

  // Compute "Why this is best" metrics
  const getSavings = () => {
    if (!topRoute || alternativeRoutes.length === 0) return null;
    const nextBest = alternativeRoutes[0];
    const timeSaved = nextBest.totalTime - topRoute.totalTime;
    const moneySaved = nextBest.totalFare - topRoute.totalFare;
    
    let message = '';
    if (timeSaved > 0 && moneySaved > 0) {
      message = `Saves you ${timeSaved} mins and ₹${moneySaved} compared to alternatives.`;
    } else if (timeSaved > 0) {
      message = `Saves you ${timeSaved} mins. Slightly higher fare (₹${Math.abs(moneySaved)}) is offset by premium comfort.`;
    } else if (moneySaved > 0) {
      message = `Saves you ₹${moneySaved}. Takes ${Math.abs(timeSaved)} mins longer, but highly economical.`;
    } else {
      message = "Best overall balance of speed, cost, and comfort for current conditions.";
    }
    return message;
  };

  const handleConfirm = () => {
    // Show premium animated modal instead of simple toast
    setIsSuccessOpen(true);
    // Optionally trigger haptic feedback here if hardware supported
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  };

  return (
    <div className="min-h-screen bg-void pt-20 pb-32 overflow-x-hidden text-yatri-text">
      <DashboardHeader onSearch={() => navigate('/home')} />

      <main className="max-w-[1600px] mx-auto px-6 lg:px-8 pt-8">
        
        {/* Top Header & Smart Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-[10px] text-ember font-bold uppercase tracking-[0.2em] mb-1 flex items-center gap-2">
              <Sparkles size={12} /> Yatri AI Engine Configured
            </p>
            <h1 className="text-3xl lg:text-4xl font-display font-black text-white uppercase tracking-tight">
              {source?.slice(0,12)} <span className="text-yatri-muted opacity-50 mx-2">→</span> {destination?.slice(0,12)}
            </h1>
          </div>
          
          <div className="flex bg-surface border border-white/10 rounded-xl p-1 gap-1 w-max shadow-lg">
            {['fastest', 'cheapest', 'eco'].map(pref => (
              <button 
                key={pref}
                onClick={() => setPreference(pref)}
                className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all
                  ${preference === pref 
                    ? 'bg-gradient-to-r from-ember to-orange-500 text-white shadow-[0_0_15px_rgba(255,106,0,0.4)]' 
                    : 'text-yatri-muted hover:text-white hover:bg-white/5'}
                `}
              >
                {pref}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING STATE OR HORIZONTAL ROUTES */}
        {loading ? (
          <div className="w-full bg-surface/50 border border-white/5 p-12 h-64 rounded-[2rem] flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
              <div className="w-12 h-12 border-4 border-white/5 border-t-ember rounded-full animate-spin" />
              <p className="font-mono text-[10px] text-yatri-muted uppercase tracking-[0.4em]">Simulating Vector Grids...</p>
            </div>
          </div>
        ) : !source || !destination ? (
           <div className="w-full glass bg-surface/50 p-12 rounded-[2rem] flex flex-col items-center text-center gap-6 border-white/5 shadow-2xl">
              <div className="w-20 h-20 bg-ember/10 rounded-full flex items-center justify-center text-ember border border-ember/20">
                <Navigation size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight">No Route Configured</h3>
                <p className="text-yatri-muted text-sm mt-1 max-w-sm">Please select your source and destination on the dashboard to generate AI-optimized transit routes.</p>
              </div>
              <button 
                onClick={() => navigate('/home')}
                className="btn-primary px-8 py-3.5 rounded-xl font-bold uppercase tracking-widest text-sm"
              >
                Go to Dashboard
              </button>
           </div>
        ) : (
          <div className="flex flex-col gap-6">
            
            {/* Horizontal Scroll Area for Routes */}
            <div className="w-full relative">
              <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory pt-2 px-1 scrollbar-hide">
                {routes.map((route) => (
                  <RouteCard 
                    key={route.id}
                    route={route} 
                    src={source} 
                    dst={destination} 
                    isSelected={selectedId === route.id}
                    onClick={() => setSelectedId(route.id)}
                  />
                ))}
              </div>
              
              {/* Fade out edges for scroll indication */}
              <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-l from-void to-transparent pointer-events-none" />
            </div>

            {/* Selected Route Sticky CTA */}
            <div className="sticky bottom-6 z-40 px-2">
              <GlassCard className="p-4 bg-surface/90 border border-ember/30 shadow-[0_20px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl transition-all duration-300">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 w-full md:w-auto">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-yatri-muted">Selected</span>
                    <span className="text-lg font-display font-bold text-white truncate max-w-[200px]">{selectedRoute?.name}</span>
                  </div>
                  <div className="hidden md:block h-8 w-px bg-white/10" />
                  <div className="flex gap-6">
                    <div className="flex flex-col">
                      <span className="text-xl font-display font-black text-white">{selectedRoute?.totalTime}<span className="text-xs text-yatri-muted ml-0.5">m</span></span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-display font-black text-white"><span className="text-sm text-yatri-muted mr-0.5">₹</span>{selectedRoute?.totalFare}</span>
                    </div>
                  </div>
                  
                  {/* Small Rationale for desktop */}
                  {topRoute?.id === selectedId && (
                    <div className="hidden lg:flex items-center gap-2 ml-4 px-3 py-1.5 rounded-lg bg-ember/10 border border-ember/20">
                      <TrendingDown size={14} className="text-ember" />
                      <span className="text-[10px] font-bold text-ember uppercase tracking-wider">{getSavings()}</span>
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={handleConfirm}
                  className="w-full md:w-auto h-12 md:h-14 px-8 py-0 btn-primary rounded-xl flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  <Navigation size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span className="text-sm font-bold uppercase tracking-widest">Confirm Journey</span>
                </button>
              </GlassCard>
            </div>

            {/* Analytics Section below routes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-2">
              
              {/* Main Analytics Data */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <YatriAISuggest />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass p-6 bg-surface border-white/[0.06] flex flex-col justify-between">
                    <div className="flex items-center gap-3">
                      <Cpu size={18} className="text-ember" />
                      <h4 className="font-display font-bold text-white uppercase tracking-tight">Neural Load</h4>
                    </div>
                    <div className="mt-6">
                      <div className="flex justify-between text-[10px] font-mono mb-2 uppercase font-bold tracking-wider">
                        <span className="text-yatri-muted">Computing Optimal Path</span>
                        <span className="text-ember">98%</span>
                      </div>
                      <div className="h-1.5 bg-void rounded-full overflow-hidden border border-white/5 relative">
                        <div className="h-full w-[98%] bg-gradient-to-r from-orange-600 to-ember relative">
                           <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-yatri-muted leading-relaxed mt-5">
                      Processing 14.2M data points across Mumbai's transit network. Carbon-efficiency score optimized for current weather.
                    </p>
                  </div>
                  
                  <StatCard 
                    label="Network Rewards" 
                    value="+120" 
                    suffix=" ❂" 
                    icon={Award} 
                    color="gold-reverse"
                    subtext="Points Earnable"
                  />
                </div>
              </div>

              {/* Sidebar Insights */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <RouteComparisonChart data={routes.map(r => ({
                  name: r.name,
                  fare: r.totalFare,
                  time: r.totalTime
                }))} />
                <MonsoonInsight />
              </div>
            </div>
            
          </div>
        )}
      </main>

      {/* SUCCESS MODAL PORTAL */}
      <SuccessModal 
        isOpen={isSuccessOpen} 
        onClose={() => setIsSuccessOpen(false)} 
        route={selectedRoute} 
      />
    </div>
  );
};

export default Routes;
