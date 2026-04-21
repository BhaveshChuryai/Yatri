import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useJourney } from '../context/JourneyContext';
import { useRewards } from '../context/RewardsContext';
import { ALERTS_DATA, STATIONS } from '../data/dummyData';
import { getTimeOfDayGreeting } from '../lib/timeUtils';
import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { 
  Search, 
  MapPin, 
  RefreshCcw, 
  ArrowRight, 
  Clock, 
  Zap, 
  TrendingUp, 
  Leaf, 
  Award,
  AlertCircle 
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { planJourney } = useJourney();
  const { stats, points } = useRewards();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [error, setError] = useState('');

  const hour = new Date().getHours();
  const greeting = getTimeOfDayGreeting(hour);
  const firstName = user?.name?.split(' ')[0] || 'Traveler';

  const handlePlanJourney = (e) => {
    e.preventDefault();
    if (!source || !destination) {
      setError('Please select both source and destination');
      return;
    }
    planJourney(source, destination);
    navigate('/routes');
  };

  const swapStations = () => {
    setSource(destination);
    setDestination(source);
  };

  // Filter stations for dropdown
  const stationList = Object.keys(STATIONS);

  return (
    <div className="min-h-screen pb-32 pt-8 px-6 overflow-x-hidden">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="font-display font-medium text-4xl text-white tracking-tight uppercase">
          {greeting}, <span className="gold-text font-black">{firstName}</span>
        </h2>
        <p className="text-yatri-muted text-[10px] font-mono tracking-[0.2em] mt-2 flex items-center gap-2 uppercase">
          Mumbai Terminal <span className="text-gold">·</span> 32°C <span className="text-gold">·</span> <span className="text-ember animate-pulse font-bold">Rain Warning Alpha</span>
        </p>
      </motion.div>

      {/* Live Conditions Strip */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8 -mx-6 px-6">
        {ALERTS_DATA.filter(a => !a.resolved).map(alert => (
          <motion.div 
            key={alert.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/alerts')}
            className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl glass border-l-4 ${
              alert.severity === 'critical' ? 'border-red-500' : 'border-gold'
            }`}
          >
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              alert.severity === 'critical' ? 'bg-red-500' : 'bg-gold'
            }`} />
            <span className="text-xs font-bold text-white whitespace-nowrap">{alert.title}</span>
          </motion.div>
        ))}
      </div>

      {/* Journey Input Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Zap size={100} className="text-white" />
          </div>

          <form onSubmit={handlePlanJourney} className="relative z-10">
            <div className="space-y-4">
              {/* Source */}
              <div className="relative">
                <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 mb-1 block">From</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember transition-colors" size={18} />
                  <select 
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white focus:outline-none focus:border-ember appearance-none font-body"
                  >
                    <option value="" className="bg-void">Where from?</option>
                    {stationList.map(s => <option key={s} value={s} className="bg-void">{STATIONS[s].name}</option>)}
                  </select>
                </div>
              </div>

              {/* Swap Button */}
              <div className="flex justify-center -my-2 relative z-20">
                <motion.button 
                  type="button"
                  whileTap={{ rotate: 180 }}
                  onClick={swapStations}
                  className="w-10 h-10 rounded-full glass border-white/20 flex items-center justify-center text-ember hover:text-white transition-colors"
                >
                  <RefreshCcw size={18} />
                </motion.button>
              </div>

              {/* Destination */}
              <div className="relative">
                <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 mb-1 block">To</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-crimson group-focus-within:text-ember transition-colors" size={18} />
                  <select 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white focus:outline-none focus:border-ember appearance-none font-body"
                  >
                    <option value="" className="bg-void">Where to?</option>
                    {stationList.map(s => <option key={s} value={s} className="bg-void">{STATIONS[s].name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {error && <p className="text-red-400 text-xs mt-4 ml-1 flex items-center gap-1"><AlertCircle size={12} /> {error}</p>}

            <button 
              type="submit"
              className="w-full h-14 mt-8 btn-primary rounded-xl font-display font-bold text-lg flex items-center justify-center gap-2"
            >
              Find Best Route
              <ArrowRight size={20} />
            </button>
          </form>
        </GlassCard>
      </motion.div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[
          { label: 'Network Points', value: points, icon: Award, color: 'text-gold' },
          { label: 'Carbon Credit', value: stats.co2Saved, icon: Leaf, color: 'text-jade', suffix: ' kg' },
          { label: 'Time Optimization', value: 3.2, icon: Zap, color: 'text-gold-bright', suffix: ' hrs' },
          { label: 'System Usage', value: stats.totalJourneys, icon: TrendingUp, color: 'text-white' }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.05 }}
          >
            <GlassCard className="p-4 flex flex-col items-center text-center">
              <stat.icon size={18} className={`${stat.color} mb-2`} />
              <p className="text-xl font-display font-bold text-white">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} decimals={stat.label === 'CO₂ Saved' || stat.label === 'Time Saved' ? 1 : 0} />
              </p>
              <p className="text-[10px] text-yatri-muted uppercase tracking-widest mt-1">{stat.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Quick Tips or Insights */}
      <GlassCard className="bg-ember/5 border-ember/20">
        <h4 className="font-display font-bold text-white mb-2 flex items-center gap-2">
          <Zap size={16} className="text-ember fill-ember/20" />
          Yatri Insight
        </h4>
        <p className="text-xs text-yatri-muted leading-relaxed">
          Peak hour detected. Using <span className="text-ember font-bold">Metro Line 1</span> currently saves up to 22 mins compared to road transport near Andheri.
        </p>
      </GlassCard>
    </div>
  );
};

export default Home;
