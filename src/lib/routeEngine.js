import { ROUTE_PAIRS } from '../data/dummyData';
import { calculateTrainFare, calculateMetroFare, calculateBusFare, calculateAutoFare, calculateCabFare, getCO2 } from './fareCalculator';
import { isPeakHour } from './timeUtils';

/**
 * Intelligent Route Generation Engine (Mock)
 */

export const generateRoutes = (source, destination, departureTime, preference = 'fastest') => {
  const key = `${source}|${destination}`;
  const now = new Date();
  const hour = departureTime ? new Date(departureTime).getHours() : now.getHours();
  const isPeak = isPeakHour(hour);
  
  let routes = [];

  // 1. Check if we have hardcoded pairs
  if (ROUTE_PAIRS[key]) {
    routes = JSON.parse(JSON.stringify(ROUTE_PAIRS[key]));
  } 
  
  // 2. Guarantee we have at least 3 routes
  if (!routes || routes.length < 3) {
    const existingNames = routes?.map(r => r.name) || [];
    const fallbacks = [
      generateGenericRoute('Fastest Rail/Metro', 'train', 14, 1.3),
      generateGenericRoute('Economical Bus', 'bus', 15, 0.6),
      generateGenericRoute('Direct Cab', 'cab', 12, 3.5),
      generateGenericRoute('Premium AC Bus', 'bus', 16, 1.2)
    ];

    fallbacks.forEach(fb => {
      if (routes.length < 3 && !existingNames.includes(fb.name)) {
        routes.push(fb);
      }
    });
  }

  // 3. Apply time modifiers and scoring
  let processedRoutes = routes.map(route => {
    // Apply peak modifiers to segments
    route.segments.forEach(seg => {
      if (isPeak) {
        if (seg.mode === 'bus' || seg.mode === 'cab' || seg.mode === 'auto') {
          seg.duration += Math.floor(seg.duration * 0.4);
        }
      }
    });

    // Re-calculate totals
    route.totalTime = route.segments.reduce((acc, s) => acc + s.duration, 0);
    
    // Score route based on preference
    route.score = calculateScore(route, preference);
    
    return route;
  });

  // 4. Sort and eliminate near-duplicates based on fare & time similarity
  processedRoutes.sort((a, b) => b.score - a.score);
  
  // Filter out identical or extremely similar routes
  processedRoutes = processedRoutes.filter((route, index, self) => 
    index === self.findIndex((t) => (
      Math.abs(t.totalTime - route.totalTime) < 5 && Math.abs(t.totalFare - route.totalFare) < 20
    ))
  );

  // Still ensure we return minimum 2-3 if filtering caused drop
  if (processedRoutes.length === 1) {
     processedRoutes.push(generateGenericRoute('Alternate Transit', 'bus', 18, 0.9));
  }

  // 5. Apply Tagging System
  let fastest = processedRoutes[0], cheapest = processedRoutes[0], bestValue = processedRoutes[0];
  
  processedRoutes.forEach(r => {
    r.tags = [];
    if (r.totalTime < fastest.totalTime) fastest = r;
    if (r.totalFare < cheapest.totalFare) cheapest = r;
    if (r.score > bestValue.score) bestValue = r;
  });

  fastest.tags.push("FASTEST");
  
  if (cheapest.id !== fastest.id) {
    cheapest.tags.push("CHEAPEST");
  } else {
    fastest.tags = ["FASTEST & CHEAPEST"];
  }

  if (bestValue.id !== fastest.id && bestValue.id !== cheapest.id) {
    bestValue.tags.push("BEST VALUE");
  } else if (!bestValue.tags.includes("BEST VALUE") && !bestValue.tags.includes("FASTEST & CHEAPEST")) {
    bestValue.tags.push("BEST VALUE");
  }

  // Yatri Pick logic
  processedRoutes[0].yatriPick = true;
  processedRoutes[0].confidence = Math.floor(Math.random() * (98 - 90) + 90);

  return processedRoutes;
};

const generateGenericRoute = (name, primaryMode, baseDist, priceFactor) => {
  const duration = baseDist * (primaryMode === 'train' ? 3 : primaryMode === 'bus' ? 6 : 4);
  return {
    id: `g-${Math.random().toString(36).substr(2, 5)}`,
    name,
    segments: [
      { mode: 'walk', duration: 5, distance: 0.5 },
      { mode: primaryMode, from: 'Source', to: 'Destination', duration, fare: Math.round(baseDist * priceFactor * 10), co2: baseDist * 0.1 }
    ],
    totalTime: duration + 5,
    totalFare: Math.round(baseDist * priceFactor * 10),
    totalCo2: baseDist * 0.1,
    transfers: 0,
    comfort: primaryMode === 'cab' ? 9 : 5
  };
};

const calculateScore = (route, pref) => {
  const timeWeight = pref === 'fastest' ? 2.0 : 1.0;
  const fareWeight = pref === 'cheapest' ? 2.0 : 1.0;
  const ecoWeight = pref === 'eco' ? 2.0 : 1.0;
  
  // Lower is better for stats, so we invert
  const timeScore = 100 - Math.min(100, route.totalTime);
  const fareScore = 100 - Math.min(100, route.totalFare / 5);
  const ecoScore = 100 - Math.min(100, route.totalCo2 * 10);
  
  return (timeScore * timeWeight) + (fareScore * fareWeight) + (ecoScore * ecoWeight) + (route.comfort * 5);
};
