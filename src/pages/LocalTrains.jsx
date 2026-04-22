import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Train as TrainIcon, ThumbsUp, MapPin } from 'lucide-react';
import { fetchTrainStatus } from '../services/trainService';
import FilterBar from '../components/local-trains/FilterBar';
import TrainCard from '../components/local-trains/TrainCard';

const LocalTrains = () => {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ line: 'All', type: 'All' });
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const loadData = async (shouldShowLoader = true) => {
    if (shouldShowLoader) setLoading(true);
    try {
      const data = await fetchTrainStatus(filters);
      setTrains(data);
      setLastRefreshed(new Date());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleRefresh = () => {
    loadData(true);
  };

  return (
    <div className="min-h-screen bg-void w-full pb-32">
      {/* Background Ambience */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-ember/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-lg mx-auto px-6 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-black text-3xl text-white tracking-tight flex items-center gap-2">
              <TrainIcon className="text-ember" size={28} />
              Mumbai Local
            </h1>
            <p className="text-yatri-muted text-sm mt-1 flex items-center gap-1">
              <MapPin size={12} /> Live Network Status
            </p>
          </div>
          <button 
            onClick={handleRefresh}
            disabled={loading}
            className="p-3 rounded-full bg-surface border border-white/10 hover:border-ember hover:text-ember transition-colors active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin text-ember' : 'text-yatri-muted'} />
          </button>
        </div>

        {/* Filter Bar */}
        <FilterBar filters={filters} setFilters={setFilters} />

        {/* Gamification/Insight Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-jade/10 to-transparent border border-jade/20 flex items-start gap-3"
        >
          <div className="mt-1 p-1.5 rounded-full bg-jade/20 text-jade">
            <ThumbsUp size={16} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white mb-0.5">Smart Suggestion</h3>
            <p className="text-xs text-yatri-muted leading-relaxed">
              Trains arriving in the next 15 mins might be highly crowded. Wait a bit for <span className="text-jade font-bold">Low Crowd</span> options to secure a seat.
            </p>
          </div>
        </motion.div>

        {/* Train List */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {loading ? (
              <motion.div
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-full h-32 rounded-2xl bg-surface border border-white/5 animate-shimmer" style={{ backgroundImage: 'linear-gradient(90deg, #141428 0%, #1c1c33 50%, #141428 100%)', backgroundSize: '400% 100%' }} />
                ))}
              </motion.div>
            ) : trains.length > 0 ? (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                {trains.map((train, index) => (
                  <TrainCard key={train.id + train.actualTime} train={train} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-4 text-yatri-muted opacity-50">
                  <TrainIcon size={32} />
                </div>
                <h3 className="text-white font-bold mb-1">No Routes Found</h3>
                <p className="text-yatri-muted text-sm">Try adjusting your filters to see more results.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Footer info */}
        <div className="text-center mt-8 text-[10px] text-yatri-muted/50 font-mono tracking-wider">
          SYSTEM_SYNC: {lastRefreshed.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default LocalTrains;
