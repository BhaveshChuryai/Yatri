import { SIMULATION_EVENTS } from '../data/dummyData';

/**
 * YATRI Live Simulation Engine
 */

let simulationInterval = null;

export const startSimulation = (routes, callbacks) => {
  const { onEvent, onRerank, onHealthChange } = callbacks;
  
  if (simulationInterval) clearInterval(simulationInterval);
  
  simulationInterval = setInterval(() => {
    // 1. Pick a random event
    const event = SIMULATION_EVENTS[Math.floor(Math.random() * SIMULATION_EVENTS.length)];
    
    // 2. Clone routes to mutate
    const updatedRoutes = JSON.parse(JSON.stringify(routes));
    
    // 3. Apply event logic
    let eventHappened = false;
    updatedRoutes.forEach(route => {
      if (route.id === event.routeId) {
        eventHappened = true;
        const segment = route.segments.find(s => s.mode === event.segmentMode);
        if (segment) {
          if (event.type === 'delay') {
            segment.duration += event.extraMinutes;
          } else if (event.type === 'surge') {
            segment.surgeMultiplier = event.newMultiplier;
          } else if (event.type === 'clear') {
            segment.duration = Math.max(5, segment.duration - event.minutesSaved);
          }
        }
        
        // Re-calculate totals
        route.totalTime = route.segments.reduce((acc, s) => acc + s.duration, 0);
      }
    });

    if (eventHappened) {
      // 4. Re-rank based on new times
      updatedRoutes.sort((a, b) => a.totalTime - b.totalTime);
      
      // Update YATRI PICK
      updatedRoutes.forEach((r, i) => {
        r.yatriPick = (i === 0);
      });

      // 5. Fire callbacks
      if (onEvent) onEvent(event);
      if (onRerank) onRerank(updatedRoutes);
      
      const health = calculateHealth(updatedRoutes);
      if (onHealthChange) onHealthChange(health);
    }
  }, 6000); // Trigger every 6 seconds
};

export const stopSimulation = () => {
  if (simulationInterval) {
    clearInterval(simulationInterval);
    simulationInterval = null;
  }
};

const calculateHealth = (routes) => {
  const averageDelay = 0; // Simplified for mock
  if (averageDelay > 20) return 'critical';
  if (averageDelay > 10) return 'minor';
  return 'normal';
};
