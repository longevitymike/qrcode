import { KPICard } from './KPICard';
import { ScansChart } from './charts/ScansChart';
import { DeviceChart } from './charts/DeviceChart';
import { CountryList } from './CountryList';
import { ActivityFeed } from './ActivityFeed';
import { BarChart3, QrCode, Users, Clock } from 'lucide-react';
import { scanData, deviceData, countryData, recentActivity } from '../constants/mockData';

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-yp-text-primary">Dashboard</h1>
          <p className="text-yp-text-secondary mt-1">Welcome back! Here's what's happening with your QR codes.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          title="Total Scans"
          value={24685}
          change={12.5}
          trend="up"
          icon={<BarChart3 className="w-4 h-4" />}
        />
        <KPICard
          title="Unique Scanners"
          value={8942}
          change={8.2}
          trend="up"
          icon={<Users className="w-4 h-4" />}
        />
        <KPICard
          title="Active Codes"
          value={127}
          change={-2.1}
          trend="down"
          icon={<QrCode className="w-4 h-4" />}
        />
        <KPICard
          title="Avg. Latency"
          value="245ms"
          change={0}
          trend="neutral"
          icon={<Clock className="w-4 h-4" />}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <ScansChart data={scanData} className="xl:col-span-2" />
        <DeviceChart data={deviceData} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CountryList data={countryData} />
        <ActivityFeed activities={recentActivity} />
      </div>
    </div>
  );
}