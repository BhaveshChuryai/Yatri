import { useAuth } from '../context/AuthContext';
import { useRewards } from '../context/RewardsContext';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import RankBadge from '../components/rewards/RankBadge';
import BadgeGrid from '../components/rewards/BadgeGrid';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import PointsCounter from '../components/rewards/PointsCounter';
import { 
  Settings, 
  MapPin, 
  Leaf, 
  Clock, 
  TrendingUp, 
  LogOut, 
  ChevronRight,
  Bell,
  Heart,
  History,
  Navigation
} from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const { rank, stats, badges, points, streak } = useRewards();

  const handleLogout = async () => {
    await logout();
  };

  const travelHistory = [
    { from: 'Andheri', to: 'BKC', date: 'Today, 8:15 AM', mode: 'Metro + Auto', pts: 65, co2: 0.8 },
    { from: 'CST', to: 'Dadar', date: 'Yesterday, 6:30 PM', mode: 'Local Train', pts: 25, co2: 0.3 },
    { from: 'Kurla', to: 'Bandra', date: '19 Apr, 9:20 AM', mode: 'BEST Bus', pts: 45, co2: 0.6 }
  ];

  return (
    <div className="min-h-screen pb-32 pt-8 px-6">
      {/* Hero Section */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full border-2 border-ember p-1 shadow-[0_0_20px_rgba(234,88,12,0.3)]">
            <div className="w-full h-full rounded-full bg-surface border border-white/10 flex items-center justify-center overflow-hidden">
              <span className="text-3xl font-display font-bold text-white">
                {user?.name?.[0] || 'T'}
              </span>
            </div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
            <RankBadge rank={rank} size="md" />
          </div>
        </div>
        <h2 className="font-display font-bold text-2xl text-white tracking-tight">{user?.name || 'Traveler'}</h2>
        <p className="text-yatri-muted text-xs font-mono uppercase tracking-[0.2em] mt-1">{user?.email}</p>
      </div>

      {/* Rewards Progress */}
      <GlassCard className="mb-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4">
          <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] flex items-center justify-end gap-1">
            <span className="animate-pulse">🔥</span> {streak} Day Streak
          </p>
        </div>

        <div className="flex justify-between items-end mb-4 pr-12">
          <div>
            <p className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest mb-1">Total Points</p>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display font-bold text-white">
                <AnimatedNumber value={points} />
              </span>
              <span className="text-gold text-xl">✦</span>
            </div>
          </div>
          <p className="text-[10px] text-yatri-muted uppercase font-bold tracking-widest pb-1">
            {rank.pointsToNext ? `${points} / ${rank.nextMin}` : 'Max Tier Reached'}
          </p>
        </div>

        {rank.nextMin && (
          <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(points / rank.nextMin) * 100}%` }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-crimson to-ember"
            />
          </div>
        )}
      </GlassCard>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <GlassCard className="p-4 flex flex-col items-center">
          <Leaf size={18} className="text-jade mb-2" />
          <p className="text-lg font-display font-bold text-white">{stats.co2Saved}kg</p>
          <p className="text-[8px] text-yatri-muted uppercase tracking-widest">CO₂ Saved</p>
        </GlassCard>
        <GlassCard className="p-4 flex flex-col items-center">
          <Clock size={18} className="text-blue-400 mb-2" />
          <p className="text-lg font-display font-bold text-white">3.2 hrs</p>
          <p className="text-[8px] text-yatri-muted uppercase tracking-widest">Time Saved</p>
        </GlassCard>
      </div>

      {/* Achievements Section */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">Achievements</h3>
          <span className="text-[10px] text-ember font-bold uppercase tracking-widest">{badges.length} Unlocked</span>
        </div>
        <BadgeGrid earned={badges} />
      </div>

      {/* Travel History */}
      <div className="mb-10">
        <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider mb-6">Recent Journeys</h3>
        <div className="space-y-4">
          {travelHistory.map((trip, idx) => (
            <GlassCard key={idx} className="p-4 py-3 flex items-center justify-between group hover:bg-white/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-ember-light">
                  <Navigation size={20} className={idx === 1 ? 'rotate-90' : ''} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-none">
                    {trip.from} <ArrowRight size={8} className="inline mx-1" /> {trip.to}
                  </h4>
                  <p className="text-[10px] text-yatri-muted mt-1">{trip.date} • {trip.mode}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gold">+{trip.pts} ✦</p>
                <p className="text-[8px] text-jade uppercase font-mono mt-0.5">🌿 {trip.co2}kg</p>
              </div>
            </GlassCard>
          ))}
        </div>
        <button className="w-full mt-6 py-4 glass border-white/5 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-yatri-muted hover:text-white transition-all">
          <History size={14} />
          View Complete History
        </button>
      </div>

      {/* Settings Section */}
      <div className="space-y-3">
        <button className="w-full glass p-5 rounded-2xl flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <Bell size={20} className="text-yatri-muted group-hover:text-ember transition-colors" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Notification Settings</span>
          </div>
          <ChevronRight size={16} className="text-yatri-muted" />
        </button>
        <button className="w-full glass p-5 rounded-2xl flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <Settings size={20} className="text-yatri-muted group-hover:text-ember transition-colors" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Preferences</span>
          </div>
          <ChevronRight size={16} className="text-yatri-muted" />
        </button>
        <button 
          onClick={handleLogout}
          className="w-full p-5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-between group"
        >
          <div className="flex items-center gap-4 font-body">
            <LogOut size={20} className="text-red-500" />
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Terminate Session</span>
          </div>
          <ChevronRight size={16} className="text-red-500" />
        </button>
      </div>
    </div>
  );
};

export default Profile;
