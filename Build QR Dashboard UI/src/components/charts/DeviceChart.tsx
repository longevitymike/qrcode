import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Smartphone, Monitor, Tablet } from 'lucide-react';
import { DeviceData } from '../../types';

interface DeviceChartProps {
  data: DeviceData[];
  title?: string;
  size?: 'sm' | 'md';
}

export function DeviceChart({ data, title = "Device Breakdown", size = 'md' }: DeviceChartProps) {
  const chartSize = size === 'sm' ? { inner: 40, outer: 70, height: 'h-48' } : { inner: 60, outer: 80, height: 'h-64' };

  return (
    <Card className="bg-yp-surface border-yp-border">
      <CardHeader>
        <CardTitle className="text-yp-text-primary">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className={`${chartSize.height} mb-4`}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={chartSize.inner}
                outerRadius={chartSize.outer}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3">
          {data.map((device) => {
            const Icon = device.name === 'Mobile' ? Smartphone : 
                       device.name === 'Desktop' ? Monitor : Tablet;
            return (
              <div key={device.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: device.color }}
                  />
                  <Icon className="w-4 h-4 text-yp-text-secondary" />
                  <span className="text-sm text-yp-text-primary">{device.name}</span>
                </div>
                <span className="text-sm font-medium text-yp-text-primary">{device.value}%</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}