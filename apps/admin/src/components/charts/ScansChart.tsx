import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

// Mock data for demonstration
const mockData = [
  { name: 'Jan 1', scans: 120 },
  { name: 'Jan 5', scans: 200 },
  { name: 'Jan 10', scans: 180 },
  { name: 'Jan 15', scans: 350 },
  { name: 'Jan 20', scans: 280 },
  { name: 'Jan 25', scans: 450 },
  { name: 'Jan 30', scans: 380 },
];

export function ScansChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255, 255, 255, 0.7)', fontSize: 12 }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'rgba(255, 255, 255, 0.7)', fontSize: 12 }}
          />
          <Line 
            type="monotone" 
            dataKey="scans" 
            stroke="#00FFFF" 
            strokeWidth={3}
            dot={{ fill: '#00FFFF', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#00FFFF', strokeWidth: 2, fill: '#00FFFF' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}