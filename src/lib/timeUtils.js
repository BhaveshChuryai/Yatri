/**
 * Time and Date Utilities for Journey Planning
 */

export const isPeakHour = (hour) => {
  // Mumbai Peak Hours: 8:00-10:30, 17:30-20:30
  // Simplification for mock: 8-11, 17-21
  return (hour >= 8 && hour <= 11) || (hour >= 17 && hour <= 21);
};

export const isRainLikely = (month, hour) => {
  // Mumbai Monsoon: Jun-Sep (5-8)
  const isMonsoon = month >= 5 && month <= 8;
  const isEvening = hour >= 16;
  return isMonsoon && isEvening;
};

export const getTimeOfDayGreeting = (hour) => {
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Good Night';
};

export const formatDuration = (minutes) => {
  if (!minutes) return '0 min';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h ${m > 0 ? m + 'm' : ''}`;
  return `${m} min`;
};

export const getDelayEstimate = (mode, isPeak, isRain) => {
  const baseDelays = {
    train: { min: 0, max: 5 },
    metro: { min: 0, max: 2 },
    bus: { min: 5, max: 15 },
    auto: { min: 5, max: 20 },
    cab: { min: 5, max: 25 }
  };
  
  let multiplier = 1.0;
  if (isPeak) multiplier += 0.5;
  if (isRain) multiplier += 0.8;
  
  const base = baseDelays[mode] || { min: 0, max: 10 };
  return {
    min: Math.floor(base.min * multiplier),
    max: Math.floor(base.max * multiplier),
    probability: isPeak || isRain ? 0.7 : 0.2
  };
};
