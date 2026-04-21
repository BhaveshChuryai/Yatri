import { isPeakHour } from './timeUtils';

/**
 * YATRI Rewards & Gamification Engine
 */

export const BADGE_DEFINITIONS = {
  eco_warrior: {
    id: 'eco_warrior',
    label: 'Eco Warrior',
    icon: '🌿',
    description: 'Chose eco-friendly routes 5 times',
    condition: (stats) => stats.ecoJourneys >= 5
  },
  speed_demon: {
    id: 'speed_demon',
    label: 'Speed Demon',
    icon: '⚡',
    description: 'Chose the fastest route 10 times',
    condition: (stats) => stats.fastestRoutes >= 10
  },
  night_owl: {
    id: 'night_owl',
    label: 'Night Owl',
    icon: '🌙',
    description: 'Travelled after 10 PM 3 times',
    condition: (stats) => stats.nightJourneys >= 3
  },
  crowd_hero: {
    id: 'crowd_hero',
    label: 'Crowd Hero',
    icon: '👥',
    description: 'Reported crowd levels 10 times',
    condition: (stats) => stats.crowdReports >= 10
  },
  century_club: {
    id: 'century_club',
    label: 'Century Club',
    icon: '🏆',
    description: 'Completed 100 total journeys',
    condition: (stats) => stats.totalJourneys >= 100
  }
};

export const calculateJourneyPoints = (route, hour) => {
  const base = 25;
  const breakdown = [{ reason: 'Base Completion', points: base }];
  
  // Eco Bonus: CO2 < 0.05 kg/km approx (simplified check)
  const isEco = route.totalCo2 < 1.0; 
  if (isEco) {
    breakdown.push({ reason: 'Eco Choice', points: 50 });
  }
  
  // Off-Peak Bonus
  if (!isPeakHour(hour)) {
    breakdown.push({ reason: 'Off-Peak Travel', points: 30 });
  }
  
  // Multimodal Bonus
  if (route.transfers > 0) {
    breakdown.push({ reason: 'Multi-modal Bonus', points: 20 * route.transfers });
  }
  
  const total = breakdown.reduce((acc, b) => acc + b.points, 0);
  return { total, breakdown };
};

export const calculateRank = (points) => {
  if (points >= 2500) return { rank: 5, label: 'Legend', color: 'text-gold', nextRank: null, min: 2500 };
  if (points >= 1000) return { rank: 4, label: 'Pathfinder', color: 'text-orange-500', nextRank: 'Legend', min: 1000, nextMin: 2500 };
  if (points >= 500) return { rank: 3, label: 'Explorer', color: 'text-jade', nextRank: 'Pathfinder', min: 500, nextMin: 1000 };
  if (points >= 200) return { rank: 2, label: 'Navigator', color: 'text-blue-500', nextRank: 'Explorer', min: 200, nextMin: 500 };
  return { rank: 1, label: 'Commuter', color: 'text-gray-400', nextRank: 'Navigator', min: 0, nextMin: 200 };
};

export const checkBadgeUnlocks = (stats, currentBadges = []) => {
  const newlyUnlocked = [];
  Object.values(BADGE_DEFINITIONS).forEach(badge => {
    if (!currentBadges.includes(badge.id) && badge.condition(stats)) {
      newlyUnlocked.push(badge.id);
    }
  });
  return newlyUnlocked;
};
