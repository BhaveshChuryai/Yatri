// src/services/trainService.js
import { localTrainsData, timeToMinutes, minutesToTime } from '../data/localTrains';

/**
 * Smart Train Service
 * Currently simulates a live backend with intelligent modifiers.
 * Prepared for IRCTC / RapidAPI integration in the future.
 */

// Simulates fetching real-time status and predicting crowds
export const fetchTrainStatus = async (filters = { line: 'All', type: 'All' }) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  // We will dynamically warp our dummy data to be relative to the CURRENT time
  // so the UI always has data to show.
  
  let processedTrains = localTrainsData.map((train, index) => {
    // Generate a pseudo-departure time based on current time + some offset
    // This ensures we always have upcoming trains for the demo
    const offsetMinutes = (index * 7) + Math.floor(Math.random() * 10); 
    const scheduledMinutes = currentMinutes + offsetMinutes;
    
    // Calculate random delay (0 to 10 mins, weighted heavily towards 0-3)
    const isDelayed = Math.random() > 0.6;
    const delayMins = isDelayed ? Math.floor(Math.random() * 8) + 2 : 0;
    
    const actualDepartureMinutes = scheduledMinutes + delayMins;
    
    // Compute dynamic crowd level
    // Peak hours: 8-11 AM, 5-9 PM
    const h = Math.floor(scheduledMinutes / 60) % 24;
    const isPeakHour = (h >= 8 && h <= 11) || (h >= 17 && h <= 21);
    
    let dynamicCrowdProb = train.baseCrowdProbability;
    if (isPeakHour) dynamicCrowdProb += 0.2;
    dynamicCrowdProb += (Math.random() * 0.2 - 0.1); // +/- 10% randomness
    
    let crowdLevel = 'Medium';
    if (dynamicCrowdProb < 0.6) crowdLevel = 'Low';
    else if (dynamicCrowdProb > 0.85) crowdLevel = 'High';
    
    return {
      ...train,
      scheduledTime: minutesToTime(scheduledMinutes),
      actualTime: minutesToTime(actualDepartureMinutes),
      departureMinutes: actualDepartureMinutes, // For sorting
      delay: delayMins,
      crowdLevel,
      // Calculate a "score" for AI recommendation. Lower is better.
      // Score penalty for delay, high crowd, and later departure.
      aiScore: (delayMins * 2) + (crowdLevel === 'High' ? 15 : crowdLevel === 'Medium' ? 5 : 0) + (offsetMinutes * 0.5)
    };
  });

  // Apply filters
  if (filters.line !== 'All') {
    processedTrains = processedTrains.filter(t => t.line === filters.line);
  }
  if (filters.type !== 'All') {
    processedTrains = processedTrains.filter(t => t.trainType === filters.type);
  }

  // Sort by actual departure time
  processedTrains.sort((a, b) => a.departureMinutes - b.departureMinutes);

  // Take next upcoming
  const nextTrains = processedTrains.slice(0, 10);

  // Determine AI Recommended train (lowest score among the first 4)
  if (nextTrains.length > 0) {
    const subset = nextTrains.slice(0, 4);
    let bestTrain = subset[0];
    for (let i = 1; i < subset.length; i++) {
      if (subset[i].aiScore < bestTrain.aiScore) {
        bestTrain = subset[i];
      }
    }
    // Mark the best one
    bestTrain.isAiRecommended = true;
  }

  return nextTrains;
};

// --- FUTURE API PREPARATION ---
/*
export const fetchLiveTrainApi = async (trainNumber) => {
  const options = {
    method: 'GET',
    url: 'https://indian-railway-irctc.p.rapidapi.com/api/trains/v1/train/status',
    params: {
      departure_date: '20250717',
      isH5: 'true',
      client: 'web',
      deviceIdentifier: 'Mozilla Firefox-138.0.0.0',
      train_number: trainNumber
    },
    headers: {
      'x-rapidapi-key': 'YOUR_API_KEY',
      'x-rapidapi-host': 'indian-railway-irctc.p.rapidapi.com'
    }
  };
  
  try {
    const response = await axios.request(options);
    // Map response to our TrainCard format
    return response.data;
  } catch (error) {
    console.error(error);
  }
}
*/
