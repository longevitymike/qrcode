"use client";

import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { KPICard } from './KPICard';
import { ScansChart } from './charts/ScansChart';
import { DeviceChart } from './charts/DeviceChart';
import { CountryList } from './CountryList';
import { ActivityFeed } from './ActivityFeed';
import { BarChart3, QrCode, Users, Clock, AlertCircle } from 'lucide-react';
import { scanData, deviceData, countryData, recentActivity } from '../constants/mockData';
import { useMemo } from 'react';

export function Dashboard() {
  // Fetch QR codes data from Convex
  const qrCodes = useQuery(api.qrCodes.list, {});
  
  // Calculate KPIs from real data or use defaults for empty state
  const kpis = useMemo(() => {
    if (!qrCodes) {
      return {
        totalScans: 0,
        activeQrCodes: 0,
        avgLatency: "0ms",
        uniqueScanners: 0,
        isLoading: true
      };
    }

    const activeQrCodes = qrCodes.filter(qr => qr.isActive);
    const totalScans = qrCodes.reduce((sum, qr) => sum + qr.scanCount, 0);
    
    return {
      totalScans,
      activeQrCodes: activeQrCodes.length,
      avgLatency: "245ms", // This would come from analytics data
      uniqueScanners: Math.floor(totalScans * 0.65), // Rough estimate
      isLoading: false
    };
  }, [qrCodes]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-yp-text-primary">Dashboard</h1>
          <p className="text-yp-text-secondary mt-1">Welcome back! Here's what's happening with your QR codes.</p>
        </div>
      </div>

      {/* Connection Status */}
      {qrCodes === undefined && (
        <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          <span className="text-blue-800">Loading dashboard data...</span>
        </div>
      )}

      {qrCodes !== undefined && qrCodes.length === 0 && (
        <div className="flex items-center gap-2 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <AlertCircle className="h-4 w-4 text-amber-600" />
          <span className="text-amber-800">No QR codes found. Create your first QR code to see analytics.</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          title="Total Scans"
          value={kpis.isLoading ? "--" : kpis.totalScans.toLocaleString()}
          change={12.5} // This would come from analytics comparing periods
          trend="up"
          icon={<BarChart3 className="w-4 h-4" />}
        />
        <KPICard
          title="Unique Scanners"
          value={kpis.isLoading ? "--" : kpis.uniqueScanners.toLocaleString()}
          change={8.2}
          trend="up"
          icon={<Users className="w-4 h-4" />}
        />
        <KPICard
          title="Active Codes"
          value={kpis.isLoading ? "--" : kpis.activeQrCodes.toString()}
          change={qrCodes && qrCodes.length > 0 ? 0 : -100} // Show neutral when we have codes
          trend={qrCodes && qrCodes.length > 0 ? "neutral" : "down"}
          icon={<QrCode className="w-4 h-4" />}
        />
        <KPICard
          title="Avg. Latency"
          value={kpis.avgLatency}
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