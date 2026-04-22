import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALERTS_DATA, INSIGHTS_POOL } from '../data/dummyData';
import GlassCard from '../components/ui/GlassCard';
import { 
  AlertTriangle, 
  Info, 
  CloudRain, 
  Settings, 
  ArrowRight, 
  Zap, 
  ChevronRight,
  TrendingDown,
  Activity,
  History,
  Radio
} from 'lucide-react';

const Alerts = () => {
  const [filter, setFilter] = useState('all');
  const [insightIdx, setInsightIdx] = useState(0);
  const [minutesAgo, setMinutesAgo] = useState(2);

  // Auto-rotate insights
  useEffect(() => {
    const interval = setInterval(() => {
      setInsightIdx(prev => (prev + 1) % INSIGHTS_POOL.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Auto-increment minutes ago for dummy live feel
  useEffect(() => {
    const minInterval = setInterval(() => {
      setMinutesAgo(prev => prev < 59 ? prev + 1 : prev);
    }, 60000); // every minute
    return () => clearInterval(minInterval);
  }, []);

  const getAlertIcon = (type, severity) => {
    if (type.includes('Weather')) return <CloudRain />;
    if (severity === 'critical') return <AlertTriangle />;
    return <Info />;
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'critical': return { main: 'text-red-500', bg: 'bg-red-500/10', border: 'border-l-red-500', button: 'from-red-600 to-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]' };
      case 'warning': return { main: 'text-gold-bright', bg: 'bg-gold/10', border: 'border-l-gold-bright', button: 'from-yellow-600 to-gold hover:shadow-[0_0_15px_rgba(252,211,77,0.4)]' };
      case 'success': return { main: 'text-jade', bg: 'bg-jade/10', border: 'border-l-jade', button: 'from-green-600 to-jade hover:shadow-[0_0_15px_rgba(0,230,118,0.4)]' };
      case 'weather': return { main: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-l-blue-400', button: 'from-blue-600 to-blue-400 hover:shadow-[0_0_15px_rgba(96,165,250,0.4)]' };
      default: return { main: 'text-yatri-muted', bg: 'bg-yatri-muted/10', border: 'border-l-yatri-muted', button: 'from-gray-600 to-gray-400' };
    }
  };

  const filteredAlerts = ALERTS_DATA.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'train') return alert.type.includes('Train');
    if (filter === 'bus') return alert.type.includes('Bus') || alert.description.includes('BEST');
    if (filter === 'metro') return alert.type.includes('Metro');
    if (filter === 'weather') return alert.type.includes('Weather');
    return true;
  });

  return (
    <div className="min-h-screen pb-32 pt-8 px-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight flex items-center gap-3">
          Live Alerts 
          <span className="flex h-3 w-3 relative ml-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crimson opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-crimson"></span>
          </span>
        </h2>
        <p className="text-yatri-muted text-sm mt-1">Real-time status of Mumbai transit network.</p>
      </motion.div>

      {/* Yatri Brain Insights */}
      <GlassCard className="mb-10 bg-gradient-to-br from-[#141428] to-void border border-ember/30 relative overflow-hidden group shadow-[0_0_20px_rgba(255,106,0,0.1)]">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Zap size={80} className="text-ember fill-ember" />
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={insightIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col gap-3 min-h-[100px]"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl drop-shadow-md">{INSIGHTS_POOL[insightIdx].icon}</span>
              <span className="text-[10px] font-bold text-ember uppercase tracking-widest flex items-center gap-1">
                Yatri Brain Insight
              </span>
            </div>
            <p className="text-sm font-medium text-white pr-8 leading-relaxed">
              {INSIGHTS_POOL[insightIdx].text}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex-1 h-1 bg-void rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${INSIGHTS_POOL[insightIdx].confidence}%` }}
                  className="h-full bg-gradient-to-r from-orange-600 to-ember shadow-[0_0_8px_rgba(255,106,0,0.6)] relative"
                >
                  <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                </motion.div>
              </div>
              <span className="text-[10px] font-mono font-bold text-yatri-muted uppercase tracking-wider">{INSIGHTS_POOL[insightIdx].confidence}% Confidence</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </GlassCard>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8 -mx-6 px-6 pb-2">
        {['all', 'train', 'metro', 'bus', 'weather'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`
              shrink-0 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all
              ${filter === cat 
                ? 'bg-gradient-to-r from-ember to-[#FF8C42] text-white shadow-[0_0_15px_rgba(255,106,0,0.4)]' 
                : 'glass bg-surface text-yatri-muted hover:text-white hover:bg-white/5'}
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-6 relative border-l border-white/5 pl-4 ml-2">
        <AnimatePresence mode="popLayout">
          {filteredAlerts.map((alert, index) => {
            const styles = getSeverityStyle(alert.severity);
            const isUrgent = alert.severity === 'critical';
            
            return (
            <motion.div
              key={alert.id}
              layout
              initial={{ opacity: 0, x: -20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative ${alert.resolved ? 'opacity-40 grayscale hover:grayscale-0 transition-all' : ''}`}
            >
              {/* Timeline Dot */}
              <div className={`absolute -left-[23px] top-6 w-3 h-3 rounded-full flex items-center justify-center ${styles.bg}`}>
                <div className={`w-1.5 h-1.5 rounded-full bg-current ${styles.main} ${isUrgent && !alert.resolved ? 'animate-ping' : ''}`} />
              </div>

              <GlassCard className={`relative overflow-hidden p-0 border-none ${isUrgent && !alert.resolved ? 'shadow-[0_0_20px_rgba(239,68,68,0.1)] hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]' : 'hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]'} transition-all`}>
                {/* Colored Left Bar Indicator */}
                <div className={`absolute top-0 bottom-0 left-0 w-1.5 border-l-4 ${styles.border}`} />
                
                <div className="p-5 pl-7">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border border-white/10 flex items-center gap-1 ${styles.main} ${styles.bg}`}>
                        <Radio size={10} className={isUrgent ? 'animate-pulse' : ''} /> {alert.type}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-yatri-muted flex items-center gap-1">
                      {index * 2 + minutesAgo} min ago
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-2 flex items-center gap-2 leading-tight">
                    <span className={styles.main}>
                      {getAlertIcon(alert.type, alert.severity)}
                    </span>
                    {alert.title}
                  </h3>
                  
                  <p className="text-sm text-yatri-muted leading-relaxed mb-5">
                    {alert.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                    <div className="flex flex-wrap gap-2">
                      {alert.affectedRoutes.map(route => (
                        <span key={route} className="text-[9px] px-2.5 py-1 bg-void border border-white/10 rounded-md font-mono font-bold text-yatri-muted uppercase">
                          {route}
                        </span>
                      ))}
                    </div>
                    
                    {alert.alternateRoute && !alert.resolved && (
                      <button className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white transition-all group bg-gradient-to-r ${styles.button}`}>
                        View Alternate 
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )})}
        </AnimatePresence>
      </div>

      {/* History Log Anchor */}
      <div className="mt-12 text-center">
        <button className="inline-flex items-center gap-2 px-6 py-3.5 glass hover:bg-surface border border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-yatri-muted hover:text-white transition-all shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
          <History size={16} />
          View 24h Incident Log
        </button>
      </div>
    </div>
  );
};

export default Alerts;
