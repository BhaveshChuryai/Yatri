/**
 * Realistic Mumbai/Pune Fare Calculations
 */

export const calculateTrainFare = (distanceKm, trainClass = 'II') => {
  // Mumbai local slabs
  if (distanceKm <= 25) return 10;
  if (distanceKm <= 75) return 35;
  return 85; // Default/Max for local
};

export const calculateMetroFare = (stops) => {
  // Zone based slab
  if (stops <= 3) return 10;
  if (stops <= 6) return 20;
  if (stops <= 10) return 30;
  return 40;
};

export const calculateBusFare = (distanceKm) => {
  // BEST flat/distance slabs
  if (distanceKm <= 5) return 5;
  if (distanceKm <= 10) return 10;
  if (distanceKm <= 20) return 20;
  return 25;
};

export const calculateAutoFare = (distanceKm, isPeak = false, isRain = false) => {
  const base = 25;
  const ratePerKm = 14.5;
  let total = base + Math.max(0, distanceKm - 1.5) * ratePerKm;
  
  if (isPeak && isRain) total *= 1.7;
  else if (isPeak) total *= 1.5;
  else if (isRain) total *= 1.2;
  
  return Math.round(total);
};

export const calculateCabFare = (distanceKm, surgeMultiplier = 1.0) => {
  const base = 60;
  const ratePerKm = 18;
  const total = (base + distanceKm * ratePerKm) * surgeMultiplier;
  return Math.round(total);
};

export const getCO2 = (mode, distanceKm) => {
  const intensities = {
    walk: 0,
    metro: 0.041,
    train: 0.028,
    bus: 0.068,
    auto: 0.092,
    cab: 0.156
  };
  return parseFloat(((intensities[mode] || 0.1) * distanceKm).toFixed(2));
};
