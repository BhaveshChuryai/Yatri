import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import GlassCard from '../ui/GlassCard';

/**
 * Pro Dashboard Route Comparison Component
 * Visualizes the tradeoff between Fare and CO2
 */
const RouteComparisonChart = ({ data }) => {
  // Default sample data matching the "Pro" aesthetic
  const chartData = data ? data.map(d => ({...d, time: Number(d.time || Math.random() * 60 + 20).toFixed(0)})) : [
    { name: 'Shatabdi Express', fare: 950, time: 45 },
    { name: 'Shivneri Volvo', fare: 450, time: 120 },
    { name: 'Metro Line 1', fare: 65, time: 30 },
    { name: 'Private Cab', fare: 1200, time: 55 }
  ];

  // Find minimums to highlight the best options dynamically
  const minFare = Math.min(...chartData.map(d => d.fare));
  const minTime = Math.min(...chartData.map(d => d.time));

  return (
    <GlassCard className="p-6 h-[500px] bg-surface/30 border-gold/10 flex flex-col">
      <div className="mb-6">
        <h3 className="font-display font-bold text-2xl text-white tracking-tight">Route Analysis</h3>
        <p className="text-[10px] text-gold uppercase tracking-widest mt-1">Cost vs Duration (mins)</p>
      </div>

      <div className="flex-1 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#D4AF37', fontSize: 11, fontWeight: 'bold' }} 
              interval={0}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#D4AF37', fontSize: 11 }}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
            />
            
            {/* Fare Bar */}
            <Bar dataKey="fare" radius={[4, 4, 0, 0]} barSize={28}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-fare-${index}`} fill={entry.fare === minFare ? '#ff5e00' : 'rgba(255, 94, 0, 0.3)'} />
              ))}
            </Bar>
            
            {/* Time Bar */}
            <Bar dataKey="time" radius={[4, 4, 0, 0]} barSize={28}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-time-${index}`} fill={Number(entry.time) === minTime ? '#FFD700' : 'rgba(255, 215, 0, 0.3)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-white/5 mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-ember shadow-[0_0_10px_rgba(255,94,0,0.8)]" />
          <span className="text-xs font-bold text-white uppercase tracking-widest">Est. Fare</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gold-bright shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
          <span className="text-xs font-bold text-white uppercase tracking-widest">Duration (min)</span>
        </div>
      </div>
    </GlassCard>
  );
};

export default RouteComparisonChart;
