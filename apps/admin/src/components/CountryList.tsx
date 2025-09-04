import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Globe } from 'lucide-react';
import { CountryData } from '../types';

interface CountryListProps {
  data: CountryData[];
  title?: string;
  showScans?: boolean;
}

export function CountryList({ data, title = "Top Countries", showScans = false }: CountryListProps) {
  return (
    <Card className="bg-yp-surface border-yp-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yp-text-primary">
          <Globe className="w-4 h-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((country) => (
            <div key={country.country} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-lg">{country.flag}</span>
                <span className="text-sm font-medium text-yp-text-primary">{country.country}</span>
              </div>
              <div className="flex items-center gap-3">
                {!showScans && (
                  <div className="w-24 h-2 bg-yp-border rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yp-accent rounded-full"
                      style={{ width: `${country.percentage}%` }}
                    />
                  </div>
                )}
                <span className="text-sm font-medium text-yp-text-primary w-8">
                  {showScans && country.scans ? country.scans.toLocaleString() : `${country.percentage}%`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}