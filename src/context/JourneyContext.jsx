import { createContext, useContext, useState, useEffect } from 'react';
import { generateRoutes } from '../lib/routeEngine';

const JourneyContext = createContext();

export const useJourney = () => {
  const context = useContext(JourneyContext);
  if (!context) throw new Error('useJourney must be used within JourneyProvider');
  return context;
};

export const JourneyProvider = ({ children }) => {
  const [source, setSource] = useState(() => localStorage.getItem('yatri_last_src') || '');
  const [destination, setDestination] = useState(() => localStorage.getItem('yatri_last_dst') || '');
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [routes, setRoutes] = useState([]);
  const [loadingRoutes, setLoadingRoutes] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('yatri_last_src', source);
    localStorage.setItem('yatri_last_dst', destination);
  }, [source, destination]);

  const planJourney = (src, dst) => {
    setSource(src);
    setDestination(dst);
    setSelectedRoute(null);
    setRoutes([]); // Clear old routes
  };

  const getRecommendations = async (preference = 'fastest') => {
    if (!source || !destination) return;
    
    setLoadingRoutes(true);
    // Simulate engine processing delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = generateRoutes(source, destination, null, preference);
        setRoutes(results);
        setLoadingRoutes(false);
        resolve(results);
      }, 1200);
    });
  };

  const selectRoute = (route) => {
    setSelectedRoute(route);
  };

  const clearJourney = () => {
    setSource('');
    setDestination('');
    setSelectedRoute(null);
    setRoutes([]);
    localStorage.removeItem('yatri_last_src');
    localStorage.removeItem('yatri_last_dst');
  };

  return (
    <JourneyContext.Provider
      value={{
        source,
        destination,
        selectedRoute,
        routes,
        loadingRoutes,
        planJourney,
        getRecommendations,
        selectRoute,
        clearJourney,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
};
