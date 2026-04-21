// Realistic Mumbai/Pune Transit Data for YATRI
export const STATIONS = {
  CST: { name: 'Chhatrapati Shivaji Terminus', type: 'train', zone: 'CR' },
  Dadar: { name: 'Dadar Junction', type: 'train', zone: 'CR/WR' },
  Bandra: { name: 'Bandra Terminus', type: 'train', zone: 'WR' },
  Andheri: { name: 'Andheri West', type: 'train/metro', zone: 'WR/L1' },
  Borivali: { name: 'Borivali East', type: 'train', zone: 'WR' },
  Thane: { name: 'Thane City', type: 'train', zone: 'CR' },
  Kurla: { name: 'Kurla Junction', type: 'train', zone: 'CR/HR' },
  Panvel: { name: 'Panvel Junction', type: 'train', zone: 'HR' },
  Churchgate: { name: 'Churchgate', type: 'train', zone: 'WR' },
  MumbaiCentral: { name: 'Mumbai Central', type: 'train', zone: 'WR' },
  PuneJunction: { name: 'Pune Junction', type: 'train', zone: 'PR' },
  Shivajinagar: { name: 'Shivajinagar', type: 'train', zone: 'PR' },
  Hinjewadi: { name: 'Hinjewadi IT Park', type: 'bus', zone: 'PUNE' },
  VimanNagar: { name: 'Viman Nagar', type: 'bus', zone: 'PUNE' },
  Lonavala: { name: 'Lonavala', type: 'train', zone: 'CR' },
  Belapur: { name: 'Navi Mumbai (Belapur)', type: 'train', zone: 'HR' },
  BKC: { name: 'Bandra Kurla Complex', type: 'bus/auto', zone: 'CEN' },
  Dharavi: { name: 'Dharavi', type: 'bus', zone: 'CEN' },
};

export const ROUTE_PAIRS = {
  "Andheri|BKC": [
    {
      id: 'r1',
      name: 'Metro + Auto',
      segments: [
        {
          mode: 'metro',
          line: 'Line 1',
          from: 'Andheri',
          to: 'Ghatkopar',
          stops: 8,
          duration: 22,
          fare: 40,
          co2: 0.9,
          crowd: 'high',
          platform: 'Platform 2'
        },
        { mode: 'walk', duration: 3, distance: 0.2 },
        {
          mode: 'auto',
          from: 'Ghatkopar',
          to: 'BKC',
          duration: 15,
          fare: 110,
          co2: 1.4,
          surgeMultiplier: 1.0
        }
      ],
      totalTime: 40,
      totalFare: 150,
      totalCo2: 2.3,
      transfers: 1,
      comfort: 7
    },
    {
      id: 'r2',
      name: 'BEST Direct',
      segments: [
        {
          mode: 'bus',
          route: 'BEST 302 Ltd',
          from: 'Andheri W',
          to: 'BKC Gate 3',
          stops: 12,
          duration: 55,
          fare: 12,
          co2: 3.2,
          crowd: 'medium',
          frequency: '12 min'
        }
      ],
      totalTime: 55,
      totalFare: 12,
      totalCo2: 3.2,
      transfers: 0,
      comfort: 5
    },
    {
      id: 'r3',
      name: 'Auto Direct',
      segments: [
        {
          mode: 'auto',
          from: 'Andheri',
          to: 'BKC',
          duration: 28,
          fare: 185,
          co2: 2.6,
          surgeMultiplier: 1.0
        }
      ],
      totalTime: 28,
      totalFare: 185,
      totalCo2: 2.6,
      transfers: 0,
      comfort: 6
    },
    {
      id: 'r4',
      name: 'Ola/Uber',
      segments: [
        {
          mode: 'cab',
          provider: 'Ola',
          from: 'Andheri',
          to: 'BKC',
          duration: 25,
          fare: 320,
          co2: 4.4,
          pickupEta: 6,
          surgeMultiplier: 1.4
        }
      ],
      totalTime: 31,
      totalFare: 320,
      totalCo2: 4.4,
      transfers: 0,
      comfort: 9
    }
  ],
  "CST|Pune Junction": [
    {
      id: 'r1',
      name: 'Shatabdi Express',
      segments: [
        { mode: 'walk', duration: 5, distance: 0.3 },
        {
          mode: 'train',
          trainName: '12027 Shatabdi',
          from: 'CST',
          to: 'Pune Jn',
          duration: 195,
          fare: 385,
          class: 'CC',
          co2: 5.4,
          platform: 'Platform 6',
          departure: '08:10',
          arrival: '11:25'
        }
      ],
      totalTime: 200,
      totalFare: 385,
      totalCo2: 5.4,
      transfers: 0,
      comfort: 9
    },
    {
      id: 'r2',
      name: 'Shivneri Volvo',
      segments: [
        { mode: 'train', from: 'CST', to: 'Dadar', duration: 12, fare: 5, co2: 0.3 },
        {
          mode: 'bus',
          busName: 'Shivneri AC Volvo',
          from: 'Dadar Depot',
          to: 'Swargate Pune',
          duration: 240,
          fare: 450,
          co2: 11.2,
          departure: 'Every 30 min',
          amenities: ['AC', 'WiFi', 'USB']
        }
      ],
      totalTime: 257,
      totalFare: 455,
      totalCo2: 11.5,
      transfers: 1,
      comfort: 8
    }
  ],
  "Bandra|Thane": [
    {
      id: 'r1',
      name: 'Train Connect',
      segments: [
        { mode: 'train', from: 'Bandra', to: 'Dadar', line: 'WR', duration: 12, fare: 5, co2: 0.3 },
        { mode: 'walk', duration: 5, distance: 0.3, note: 'Cross to CR platform' },
        { mode: 'train', from: 'Dadar', to: 'Thane', line: 'CR Main', duration: 38, fare: 10, co2: 1.1 }
      ],
      totalTime: 55,
      totalFare: 15,
      totalCo2: 1.4,
      transfers: 1,
      comfort: 5
    },
    {
      id: 'r3',
      name: 'Cab via EEH',
      segments: [
        {
          mode: 'cab',
          from: 'Bandra',
          to: 'Thane',
          via: 'Eastern Express Highway',
          duration: 50,
          fare: 420,
          co2: 6.2,
          surgeMultiplier: 1.2
        }
      ],
      totalTime: 50,
      totalFare: 420,
      totalCo2: 6.2,
      transfers: 0,
      comfort: 9
    }
  ]
};

export const ALERTS_DATA = [
  {
    id: 'a1',
    severity: 'critical',
    type: 'Train Delay',
    title: 'Western Line Signal Failure',
    description: 'Signal failure between Churchgate and Marine Lines. All trains delayed 15–25 min. Harbour Line alternate advised.',
    affectedRoutes: ['WR Main Line'],
    timestamp: Date.now() - 480000,
    resolved: false,
    alternateRoute: 'Harbour Line via CST'
  },
  {
    id: 'a2',
    severity: 'warning',
    type: 'Crowd Alert',
    title: 'Metro Line 1 Overcrowding',
    description: 'Andheri station at 140% capacity 6–8 PM. Allow 10 extra min for boarding. Next train in 3 min.',
    affectedRoutes: ['Metro Line 1'],
    timestamp: Date.now() - 900000,
    resolved: false
  },
  {
    id: 'a3',
    severity: 'weather',
    type: 'Weather Advisory',
    title: 'Heavy Rain — Suburban Disruption',
    description: 'IMD Alert: Heavy rain 6–9 PM across Mumbai. BEST routes 321, 507, 221 running 20–30 min late. Cab surge expected 1.6–2.1x.',
    affectedRoutes: ['BEST 321', 'BEST 507', 'BEST 221'],
    timestamp: Date.now() - 1200000,
    resolved: false
  }
];

export const INSIGHTS_POOL = [
  {
    type: 'weather',
    icon: '🌧',
    text: 'Light rain expected near Dadar at 6:30 PM. BEST routes 321 and 507 may run 10–20 min late.',
    confidence: 82
  },
  {
    type: 'network',
    icon: '🚇',
    text: 'Metro Line 1 running at 134% capacity (Andheri–Ghatkopar). Board at Versova for a seat.',
    confidence: 91
  },
  {
    type: 'economy',
    icon: '💡',
    text: 'Departing at 7:15 PM instead of 6 PM saves ₹180 in cab surge and 22 min delay probability.',
    confidence: 78
  }
];

export const SIMULATION_EVENTS = [
  {
    id: 'e1',
    routeId: 'r1',
    segmentMode: 'train',
    type: 'delay',
    extraMinutes: 14,
    reason: 'Signal failure at Matunga — Central Line',
    severity: 'high',
    affectsLine: 'CR Main'
  },
  {
    id: 'e2',
    routeId: 'r2',
    segmentMode: 'bus',
    type: 'delay',
    extraMinutes: 22,
    reason: 'BEST 507 stuck near Sion flyover — heavy traffic',
    severity: 'medium'
  },
  {
    id: 'e3',
    routeId: 'r4',
    segmentMode: 'cab',
    type: 'surge',
    newMultiplier: 2.2,
    reason: 'Heavy rain near Bandra — Ola surge active',
    severity: 'medium'
  }
];

// Helper functions (formerly in dummyData.js)
export const getRouteById = (id) => {
  // Flattening ROUTE_PAIRS to search for a specific route ID
  const allRoutes = Object.values(ROUTE_PAIRS).flat();
  return allRoutes.find(r => r.id === id);
};

export const getCrowdLevelColor = (level) => {
  const colors = {
    low: 'bg-green-500',
    medium: 'bg-yellow-500',
    high: 'bg-red-500',
  };
  return colors[level] || 'bg-gray-500';
};
