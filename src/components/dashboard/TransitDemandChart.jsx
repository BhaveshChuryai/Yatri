import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import GlassCard from '../ui/GlassCard';

/**
 * Transit Demand vs Capacity Component
 * Adds visual density and pro-analytics to the dashboard
 */
const TransitDemandChart = () => {
  // Mock data representing peak-hour trends in Mumbai
  const data = [
    { time: '06:00', demand: 200, capacity: 800 },
    { time: '08:00', demand: 850, capacity: 900 },
    { time: '10:00', demand: 980, capacity: 950 }, // Over capacity
    { time: '12:00', demand: 400, capacity: 850 },
    { time: '14:00', demand: 350, capacity: 850 },
    { time: '16:00', demand: 600, capacity: 900 },
    { time: '18:00', demand: 920, capacity: 950 },
    { time: '20:00', demand: 750, capacity: 900 },
    { time: '22:00', demand: 300, capacity: 800 },
  ];

  return (
    <GlassCard className="p-6 bg-surface/30 border-white/5 h-[300px] flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-display font-bold text-lg text-white tracking-tight uppercase">System Throughput</h3>
          <p className="text-[10px] text-yatri-muted font-mono uppercase tracking-widest mt-1">Real-time Demand vs Capacity Analysis</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded bg-gold" />
            <span className="text-[8px] font-bold text-yatri-muted uppercase">Demand</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded bg-white/20" />
            <span className="text-[8px] font-bold text-yatri-muted uppercase">Capacity</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#444', fontSize: 9, fontWeight: 'bold' }}
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ fontSize: '10px', color: '#D4AF37' }}
            />
            <Area 
              type="monotone" 
              dataKey="capacity" 
              stroke="rgba(255,255,255,0.1)" 
              fill="rgba(255,255,255,0.02)" 
              strokeWidth={1}
            />
            <Area 
              type="monotone" 
              dataKey="demand" 
              stroke="#D4AF37" 
              fillOpacity={1} 
              fill="url(#colorDemand)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default TransitDemandChart;
