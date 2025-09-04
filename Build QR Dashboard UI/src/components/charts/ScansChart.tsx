import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '../../types';

interface ScansChartProps {
  data: ChartDataPoint[];
  title?: string;
  className?: string;
}

export function ScansChart({ data, title = "Scans Last 30 Days", className }: ScansChartProps) {
  return (
    <Card className={`bg-yp-surface border-yp-border ${className}`}>
      <CardHeader>
        <CardTitle className="text-yp-text-primary">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1B1F27" />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CCFD0', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CCFD0', fontSize: 12 }}
              />
              <Line 
                type="monotone" 
                dataKey="scans" 
                stroke="#00F6E0" 
                strokeWidth={3}
                dot={{ fill: '#00F6E0', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#00F6E0', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}