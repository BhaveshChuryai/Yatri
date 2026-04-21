import { useState } from 'react';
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
  History
} from 'lucide-react';

const Alerts = () => {
  const [filter, setFilter] = useState('all');
  const [insightIdx, setInsightIdx] = useState(0);

  // Auto-rotate insights
  useState(() => {
    const interval = setInterval(() => {
      setInsightIdx(prev => (prev + 1) % INSIGHTS_POOL.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const getAlertIcon = (type, severity) => {
    if (type.includes('Weather')) return <CloudRain />;
    if (severity === 'critical') return <AlertTriangle />;
    return <Info />;
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'critical': return 'border-red-500 text-red-500 bg-red-500/10';
      case 'warning': return 'border-gold text-gold bg-gold/10';
      case 'success': return 'border-jade text-jade bg-jade/10';
      case 'weather': return 'border-blue-400 text-blue-400 bg-blue-400/10';
      default: return 'border-yatri-muted text-yatri-muted bg-yatri-muted/10';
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
        <h2 className="font-display font-bold text-3xl text-white">Live Alerts</h2>
        <p className="text-yatri-muted text-sm mt-1">Real-time status of Mumbai transit network.</p>
      </motion.div>

      {/* Yatri Brain Insights */}
      <GlassCard className="mb-10 bg-void border-ember/20 relative overflow-hidden group">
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
              <span className="text-2xl">{INSIGHTS_POOL[insightIdx].icon}</span>
              <span className="text-[10px] font-bold text-ember uppercase tracking-widest">Yatri Brain Insight</span>
            </div>
            <p className="text-sm font-medium text-white pr-8 leading-relaxed">
              {INSIGHTS_POOL[insightIdx].text}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${INSIGHTS_POOL[insightIdx].confidence}%` }}
                  className="h-full bg-ember shadow-[0_0_8px_rgba(234,88,12,0.4)]"
                />
              </div>
              <span className="text-[10px] font-mono text-yatri-muted uppercase">{INSIGHTS_POOL[insightIdx].confidence}% Confidence</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </GlassCard>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8 -mx-6 px-6">
        {['all', 'train', 'metro', 'bus', 'weather'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`
              shrink-0 px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all
              ${filter === cat ? 'bg-ember text-white shadow-lg shadow-ember/20' : 'glass text-yatri-muted'}
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <GlassCard className={`relative border-l-4 p-5 ${getSeverityStyle(alert.severity).split(' ')[0]} ${alert.resolved ? 'opacity-40' : ''}`}>
                <div className="flex justify-between items-start mb-3">
                  <div className={`px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest border ${getSeverityStyle(alert.severity)}`}>
                    {alert.type}
                  </div>
                  <span className="text-[10px] font-mono text-yatri-muted">2 min ago</span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2">
                  <span className={alert.severity === 'critical' ? 'text-red-500' : alert.severity === 'warning' ? 'text-gold' : 'text-blue-400'}>
                    {getAlertIcon(alert.type, alert.severity)}
                  </span>
                  {alert.title}
                </h3>
                
                <p className="text-xs text-yatri-muted leading-relaxed mb-4">
                  {alert.description}
                </p>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {alert.affectedRoutes.map(route => (
                      <span key={route} className="text-[8px] px-2 py-1 bg-white/5 rounded-md font-mono text-white/40 uppercase">
                        {route}
                      </span>
                    ))}
                  </div>
                  {alert.alternateRoute && !alert.resolved && (
                    <button className="flex items-center gap-1.5 text-[10px] font-bold text-ember uppercase hover:text-white transition-colors group">
                      Alternate
                      <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* History Log Anchor */}
      <div className="mt-12 text-center">
        <button className="inline-flex items-center gap-2 px-6 py-3 glass rounded-2xl text-[10px] font-bold uppercase tracking-widest text-yatri-muted hover:text-white transition-all">
          <History size={14} />
          View 24h Incident Log
        </button>
      </div>
    </div>
  );
};

export default Alerts;
