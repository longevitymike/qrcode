import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Activity } from 'lucide-react';
import { ActivityItem } from '../types';

interface ActivityFeedProps {
  activities: ActivityItem[];
  title?: string;
}

export function ActivityFeed({ activities, title = "Recent Activity" }: ActivityFeedProps) {
  return (
    <Card className="bg-yp-surface border-yp-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yp-text-primary">
          <Activity className="w-4 h-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="mt-1">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-yp-border">
                      <Icon className="w-3 h-3 text-yp-text-secondary" />
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-yp-text-primary">
                    <span className="font-medium">{activity.action}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-yp-text-secondary">{activity.user}</span>
                    <span className="text-xs text-yp-text-secondary">•</span>
                    <Badge variant="outline" className="text-xs border-yp-border text-yp-text-secondary">
                      {activity.code}
                    </Badge>
                  </div>
                  <p className="text-xs text-yp-text-secondary mt-1">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}