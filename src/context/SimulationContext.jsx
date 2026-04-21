import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { startSimulation, stopSimulation } from '../lib/simulationEngine';
import { useToast } from './ToastContext';

const SimulationContext = createContext();

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) throw new Error('useSimulation must be used within SimulationProvider');
  return context;
};

export const SimulationProvider = ({ children }) => {
  const { addToast } = useToast();
  const [isLive, setIsLive] = useState(false);
  const [networkHealth, setNetworkHealth] = useState('normal');
  const [eventLog, setEventLog] = useState([]);
  
  const startLive = useCallback((routes, onRerank) => {
    setIsLive(true);
    startSimulation(routes, {
      onEvent: (event) => {
        setEventLog(prev => [event, ...prev.slice(0, 9)]);
        addToast({
          type: event.severity === 'high' ? 'delay' : 'info',
          title: `Live Update: ${event.type.toUpperCase()}`,
          message: event.reason,
          duration: 6000
        });
      },
      onRerank,
      onHealthChange: (health) => setNetworkHealth(health)
    });
  }, [addToast]);

  const stopLive = useCallback(() => {
    setIsLive(false);
    stopSimulation();
  }, []);

  return (
    <SimulationContext.Provider value={{ isLive, networkHealth, eventLog, startLive, stopLive }}>
      {children}
    </SimulationContext.Provider>
  );
};
