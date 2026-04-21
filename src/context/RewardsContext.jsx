import { createContext, useContext, useState, useEffect } from 'react';
import { calculateJourneyPoints, calculateRank, checkBadgeUnlocks } from '../lib/rewardsEngine';

const RewardsContext = createContext();

export const useRewards = () => {
  const context = useContext(RewardsContext);
  if (!context) throw new Error('useRewards must be used within RewardsProvider');
  return context;
};

export const RewardsProvider = ({ children }) => {
  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('yatri_points');
    return saved ? parseInt(saved) : 0;
  });

  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem('yatri_badges');
    return saved ? JSON.parse(saved) : [];
  });

  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('yatri_stats');
    return saved ? JSON.parse(saved) : {
      totalJourneys: 0,
      ecoJourneys: 0,
      fastestRoutes: 0,
      nightJourneys: 0,
      crowdReports: 0,
      timeSaved: 0,
      co2Saved: 0
    };
  });

  const [streak, setStreak] = useState(0);

  useEffect(() => {
    localStorage.setItem('yatri_points', points.toString());
    localStorage.setItem('yatri_badges', JSON.stringify(badges));
    localStorage.setItem('yatri_stats', JSON.stringify(stats));
  }, [points, badges, stats]);

  const addPoints = (amount) => {
    setPoints(prev => prev + amount);
  };

  const completeJourney = (route, hour) => {
    const { total, breakdown } = calculateJourneyPoints(route, hour);
    
    setPoints(prev => prev + total);
    
    const newStats = {
      ...stats,
      totalJourneys: stats.totalJourneys + 1,
      ecoJourneys: stats.ecoJourneys + (route.totalCo2 < 1.0 ? 1 : 0),
      fastestRoutes: stats.fastestRoutes + (route.yatriPick ? 1 : 0),
      co2Saved: parseFloat((stats.co2Saved + (0.5 - route.totalCo2 / 10)).toFixed(2)) // Mock saving vs car
    };
    setStats(newStats);

    const newBadges = checkBadgeUnlocks(newStats, badges);
    if (newBadges.length > 0) {
      setBadges(prev => [...prev, ...newBadges]);
    }

    return { pointsEarned: total, breakdown, newlyUnlocked: newBadges };
  };

  const reportCrowd = () => {
    const pts = 10;
    setPoints(prev => prev + pts);
    setStats(prev => ({ ...prev, crowdReports: prev.crowdReports + 1 }));
    return pts;
  };

  const rank = calculateRank(points);

  return (
    <RewardsContext.Provider value={{ 
      points, 
      badges, 
      stats, 
      streak, 
      rank, 
      addPoints, 
      completeJourney, 
      reportCrowd 
    }}>
      {children}
    </RewardsContext.Provider>
  );
};
