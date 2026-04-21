import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useJourney } from '../context/JourneyContext';
import { useRewards } from '../context/RewardsContext';
import { useToast } from '../context/ToastContext';
import { generateRoutes } from '../lib/routeEngine';

// Components
import RouteCard from '../components/journey/RouteCard';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import MonsoonInsight from '../components/dashboard/MonsoonInsight';
import RouteComparisonChart from '../components/dashboard/RouteComparisonChart';
import StatCard from '../components/dashboard/StatCard';
import YatriAISuggest from '../components/dashboard/YatriAISuggest';
import TransitDemandChart from '../components/dashboard/TransitDemandChart';

import { 
  Banknote,
  Leaf,
  Award,
  Cpu,
  Globe,
  Radio,
  ArrowRight,
  TrendingDown,
  Navigation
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

  useEffect(() => {
    if (!source || !destination) {
      navigate('/home');
      return;
    }

    setLoading(true);
    // Simulate engine processing
    const timer = setTimeout(() => {
      const generated = generateRoutes(source, destination, null, preference);
      setRoutes(generated);
      setSelectedId(generated[0]?.id); // Default select the first (best) route
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [source, destination, preference, navigate]);

  const selectedRoute = routes.find(r => r.id === selectedId) || routes[0];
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
    addToast("Journey Confirmed", `Starting navigation for ${selectedRoute.name}. Have a safe trip!`, "success");
    // Optionally redirect to active navigation screen
  };

  return (
    <div className="min-h-screen bg-void pt-20 pb-32 overflow-x-hidden text-yatri-text">
      <DashboardHeader onSearch={() => navigate('/home')} />

      <main className="max-w-[1600px] mx-auto px-8 pt-10">
        
        {/* Top Header & Smart Filter */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-[10px] text-yatri-muted font-bold uppercase tracking-widest mb-1">Showing optimal routes for</p>
            <h1 className="text-3xl font-display font-bold text-white uppercase">{source?.slice(0,3)} → {destination?.slice(0,3)}</h1>
          </div>
          
          <div className="flex bg-surface border border-white/10 rounded-xl p-1 gap-1">
            {['fastest', 'cheapest', 'eco'].map(pref => (
              <button 
                key={pref}
                onClick={() => setPreference(pref)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all
                  ${preference === pref ? 'bg-ember text-white' : 'text-yatri-muted hover:text-white hover:bg-white/5'}
                `}
              >
                {pref}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          
          {/* Left Column: Route Selection Stack (8/12) */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 relative">
            {loading ? (
              <div className="bg-surface border border-white/5 p-12 h-[600px] rounded-3xl flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-12 h-12 border-4 border-white/5 border-t-gold rounded-full animate-spin" />
                  <p className="font-mono text-xs text-yatri-muted uppercase tracking-[0.4em]">Analyzing Traffic Vectors...</p>
                </div>
              </div>
            ) : (
              <>
                {/* Rationale Bar */}
                {topRoute?.id === selectedId && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-ember/20 to-transparent border-l-4 border-ember flex items-center gap-4">
                      <div className="p-2 bg-ember/20 rounded-full">
                        <TrendingDown size={18} className="text-ember" />
                      </div>
                      <div>
                        <p className="text-[10px] text-ember uppercase font-bold tracking-widest mb-0.5">Why this is recommended</p>
                        <p className="text-sm font-bold text-white">{getSavings()}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Route Cards Stack */}
                <div className="flex flex-col gap-4">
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

                {/* Confirm Navigation Sticky CTA inside Left Column */}
                <div className="sticky bottom-8 mt-4 z-50">
                  <GlassCard className="p-4 bg-surface/90 border-ember/30 shadow-[0_20px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl flex items-center justify-between">
                    <div className="flex items-center gap-6 px-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-yatri-muted">Selected</span>
                        <span className="text-lg font-display font-bold text-white truncate max-w-[200px]">{selectedRoute?.name}</span>
                      </div>
                      <div className="h-8 w-px bg-white/10" />
                      <div className="flex flex-col">
                        <span className="text-xl font-display font-black text-white">{selectedRoute?.totalTime}<span className="text-xs text-yatri-muted ml-0.5">m</span></span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xl font-display font-black text-white"><span className="text-sm text-yatri-muted mr-0.5">₹</span>{selectedRoute?.totalFare}</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleConfirm}
                      className="h-12 px-8 btn-primary rounded-xl flex items-center gap-2 group"
                    >
                      <Navigation size={16} className="group-hover:translate-x-1 transition-transform" />
                      <span className="text-sm font-bold uppercase tracking-wider">Confirm Journey</span>
                    </button>
                  </GlassCard>
                </div>
              </>
            )}

            {/* AI Reasoning & Detailed Analytics Strip */}
            {!loading && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="md:col-span-2">
                  <YatriAISuggest />
                </div>
                <div className="glass p-6 bg-surface border-white/[0.06] flex flex-col justify-between">
                  <div className="flex items-center gap-3">
                    <Cpu size={18} className="text-gold" />
                    <h4 className="font-display font-bold text-white uppercase tracking-tight">Neural Load</h4>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-[8px] font-mono mb-2 uppercase">
                      <span>Computing Optimal Path</span>
                      <span className="text-gold">98%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[98%] bg-gold" />
                    </div>
                  </div>
                  <p className="text-[10px] text-yatri-muted leading-tight mt-4">
                    Processing 14.2M data points across Mumbai's transit network. Carbon-efficiency score optimized for current weather.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Insights & Charts (4/12) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 gap-4">
                <StatCard 
                  label="Network Rewards" 
                  value="+120" 
                  suffix=" ❂" 
                  icon={Award} 
                  color="gold-reverse"
                  subtext="Points Earnable"
                />
            </div>

            {/* Monsoon Insight */}
            <MonsoonInsight />

            {/* Comparison Chart */}
            {!loading && (
              <RouteComparisonChart data={routes.map(r => ({
                name: r.name,
                fare: r.totalFare,
                time: r.totalTime
              }))} />
            )}

          </div>

        </div>
      </main>
    </div>
  );
};

export default Routes;
