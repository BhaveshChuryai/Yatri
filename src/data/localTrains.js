// src/data/localTrains.js

export const localTrainsData = [
  // Western Line
  { id: 'w1', line: 'Western', source: 'Churchgate', destination: 'Borivali', departureTime: '08:15', trainType: 'Fast', platform: '1', baseCrowdProbability: 0.8 },
  { id: 'w2', line: 'Western', source: 'Churchgate', destination: 'Virar', departureTime: '08:22', trainType: 'Fast', platform: '3', baseCrowdProbability: 0.9 },
  { id: 'w3', line: 'Western', source: 'Churchgate', destination: 'Andheri', departureTime: '08:28', trainType: 'Slow', platform: '2', baseCrowdProbability: 0.6 },
  { id: 'w4', line: 'Western', source: 'Bandra', destination: 'Borivali', departureTime: '08:40', trainType: 'Slow', platform: '4', baseCrowdProbability: 0.5 },
  { id: 'w5', line: 'Western', source: 'Churchgate', destination: 'Virar', departureTime: '09:05', trainType: 'Fast', platform: '3', baseCrowdProbability: 0.85 },
  { id: 'w6', line: 'Western', source: 'Andheri', destination: 'Churchgate', departureTime: '09:12', trainType: 'Fast', platform: '5', baseCrowdProbability: 0.95 },
  { id: 'w7', line: 'Western', source: 'Borivali', destination: 'Churchgate', departureTime: '09:25', trainType: 'Slow', platform: '2', baseCrowdProbability: 0.7 },
  { id: 'w8', line: 'Western', source: 'Virar', destination: 'Andheri', departureTime: '09:45', trainType: 'Slow', platform: '1', baseCrowdProbability: 0.6 },
  
  // Central Line
  { id: 'c1', line: 'Central', source: 'CSMT', destination: 'Thane', departureTime: '08:10', trainType: 'Fast', platform: '4', baseCrowdProbability: 0.8 },
  { id: 'c2', line: 'Central', source: 'CSMT', destination: 'Kalyan', departureTime: '08:18', trainType: 'Fast', platform: '5', baseCrowdProbability: 0.9 },
  { id: 'c3', line: 'Central', source: 'CSMT', destination: 'Kurla', departureTime: '08:35', trainType: 'Slow', platform: '1', baseCrowdProbability: 0.5 },
  { id: 'c4', line: 'Central', source: 'Dadar', destination: 'Kalyan', departureTime: '08:50', trainType: 'Slow', platform: '4', baseCrowdProbability: 0.7 },
  { id: 'c5', line: 'Central', source: 'Thane', destination: 'CSMT', departureTime: '09:00', trainType: 'Fast', platform: '6', baseCrowdProbability: 0.95 },
  { id: 'c6', line: 'Central', source: 'Kalyan', destination: 'Dadar', departureTime: '09:20', trainType: 'Slow', platform: '3', baseCrowdProbability: 0.8 },
  { id: 'c7', line: 'Central', source: 'Kurla', destination: 'CSMT', departureTime: '09:40', trainType: 'Slow', platform: '2', baseCrowdProbability: 0.6 },
  
  // Harbour Line
  { id: 'h1', line: 'Harbour', source: 'CSMT', destination: 'Panvel', departureTime: '08:12', trainType: 'Slow', platform: '2', baseCrowdProbability: 0.75 },
  { id: 'h2', line: 'Harbour', source: 'CSMT', destination: 'Vashi', departureTime: '08:30', trainType: 'Slow', platform: '1', baseCrowdProbability: 0.65 },
  { id: 'h3', line: 'Harbour', source: 'Vadala Road', destination: 'Panvel', departureTime: '08:45', trainType: 'Slow', platform: '3', baseCrowdProbability: 0.6 },
  { id: 'h4', line: 'Harbour', source: 'Panvel', destination: 'CSMT', departureTime: '09:10', trainType: 'Slow', platform: '1', baseCrowdProbability: 0.8 },
  { id: 'h5', line: 'Harbour', source: 'Vashi', destination: 'Vadala Road', departureTime: '09:30', trainType: 'Slow', platform: '2', baseCrowdProbability: 0.5 },
];

/**
 * Utility to parse time string "HH:mm" to minutes since midnight for easy comparison
 */
export const timeToMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

export const minutesToTime = (minutes) => {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};
