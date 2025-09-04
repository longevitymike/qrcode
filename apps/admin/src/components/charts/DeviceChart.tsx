import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Smartphone, Monitor, Tablet } from 'lucide-react';

// Mock data for demonstration
const mockData = [
  { name: 'Mobile', value: 68, color: '#00FFFF' },
  { name: 'Desktop', value: 24, color: '#00E5FF' },
  { name: 'Tablet', value: 8, color: '#00B8D4' },
];

export function DeviceChart() {
  return (
    <>
      <div className="h-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={mockData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={4}
              dataKey="value"
            >
              {mockData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-3">
        {mockData.map((device) => {
          const Icon = device.name === 'Mobile' ? Smartphone : 
                     device.name === 'Desktop' ? Monitor : Tablet;
          return (
            <div key={device.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: device.color }}
                />
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{device.name}</span>
              </div>
              <span className="text-sm font-medium">{device.value}%</span>
            </div>
          );
        })}
      </div>
    </>
  );
}