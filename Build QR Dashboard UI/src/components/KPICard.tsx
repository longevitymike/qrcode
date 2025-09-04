import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  className?: string;
}

export function KPICard({ title, value, change, trend = 'neutral', icon, className }: KPICardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <ArrowUp className="w-3 h-3" />;
      case 'down':
        return <ArrowDown className="w-3 h-3" />;
      default:
        return <Minus className="w-3 h-3" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'down':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      default:
        return 'bg-yp-border text-yp-text-secondary border-yp-border';
    }
  };

  return (
    <Card className={`bg-yp-surface border-yp-border shadow-sm ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-yp-text-secondary">{title}</h3>
          {icon && (
            <div className="text-yp-text-secondary">
              {icon}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-2xl font-semibold text-yp-text-primary mb-1">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </div>
            {change !== undefined && (
              <Badge 
                variant="outline" 
                className={`text-xs font-medium border ${getTrendColor()}`}
              >
                {getTrendIcon()}
                <span className="ml-1">
                  {change > 0 ? '+' : ''}{change}%
                </span>
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}