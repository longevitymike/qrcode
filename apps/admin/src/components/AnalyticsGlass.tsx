"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Globe, 
  Smartphone,
  Monitor,
  Tablet,
  Calendar,
  Clock,
  Users,
  Eye,
  MousePointer,
  Download,
  Share,
  Filter,
  RefreshCw
} from "lucide-react";
import { ScansChart } from "./charts/ScansChart";
import { DeviceChart } from "./charts/DeviceChart";

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  changeText: string;
  icon: React.ComponentType<any>;
  color: "cyan" | "green" | "yellow" | "purple" | "red";
}

function MetricCard({ title, value, change, changeText, icon: Icon, color }: MetricCardProps) {
  const colorClasses = {
    cyan: "from-cyan-400/10 to-cyan-600/10 border-cyan-400/30",
    green: "from-emerald-400/10 to-emerald-600/10 border-emerald-400/30",
    yellow: "from-yellow-400/10 to-yellow-600/10 border-yellow-400/30",
    purple: "from-purple-400/10 to-purple-600/10 border-purple-400/30",
    red: "from-red-400/10 to-red-600/10 border-red-400/30",
  };

  const iconColors = {
    cyan: "text-cyan-400",
    green: "text-emerald-400",
    yellow: "text-yellow-400",
    purple: "text-purple-400",
    red: "text-red-400",
  };

  return (
    <Card className={`glass-card glass-hover bg-gradient-to-br ${colorClasses[color]} border-2`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Icon className={`h-8 w-8 ${iconColors[color]}`} />
          {change !== 0 && (
            <Badge variant={change > 0 ? "default" : "destructive"} className="glass-card">
              {change > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
              {Math.abs(change)}%
            </Badge>
          )}
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-gradient">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          <p className="text-xs text-muted-foreground">{changeText}</p>
        </div>
      </CardContent>
    </Card>
  );
}

interface CountryStatsProps {
  country: string;
  flag: string;
  percentage: number;
  scans: number;
  change: number;
}

function CountryStats({ country, flag, percentage, scans, change }: CountryStatsProps) {
  return (
    <div className="flex items-center justify-between p-4 glass-card glass-hover border">
      <div className="flex items-center gap-3">
        <div className="text-2xl">{flag}</div>
        <div>
          <p className="font-medium">{country}</p>
          <p className="text-sm text-muted-foreground">{scans.toLocaleString()} scans</p>
        </div>
      </div>
      <div className="text-right">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-gradient">{percentage}%</span>
          {change !== 0 && (
            <span className={`text-xs ${change > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {change > 0 ? '+' : ''}{change}%
            </span>
          )}
        </div>
        <Progress value={percentage} className="w-20 h-2" />
      </div>
    </div>
  );
}

export function AnalyticsGlass() {
  const [timeRange, setTimeRange] = useState("7d");
  const [activeTab, setActiveTab] = useState("overview");

  const metrics = [
    {
      title: "Total Scans",
      value: "24.8K",
      change: 12.5,
      changeText: "vs last period",
      icon: Eye,
      color: "cyan" as const,
    },
    {
      title: "Unique Visitors",
      value: "18.2K",
      change: 8.3,
      changeText: "vs last period",
      icon: Users,
      color: "green" as const,
    },
    {
      title: "Click Rate",
      value: "73.4%",
      change: 5.7,
      changeText: "vs last period",
      icon: MousePointer,
      color: "purple" as const,
    },
    {
      title: "Avg. Session",
      value: "2m 34s",
      change: -3.2,
      changeText: "vs last period",
      icon: Clock,
      color: "yellow" as const,
    },
  ];

  const deviceData = [
    { device: "Mobile", percentage: 68, scans: 16856, icon: Smartphone, color: "text-cyan-400" },
    { device: "Desktop", percentage: 24, scans: 5952, icon: Monitor, color: "text-green-400" },
    { device: "Tablet", percentage: 8, scans: 1984, icon: Tablet, color: "text-yellow-400" },
  ];

  const countryData = [
    { country: "United States", flag: "🇺🇸", percentage: 35.2, scans: 8726, change: 2.1 },
    { country: "United Kingdom", flag: "🇬🇧", percentage: 18.7, scans: 4637, change: 5.3 },
    { country: "Germany", flag: "🇩🇪", percentage: 12.4, scans: 3075, change: -1.2 },
    { country: "France", flag: "🇫🇷", percentage: 9.8, scans: 2430, change: 3.4 },
    { country: "Canada", flag: "🇨🇦", percentage: 7.2, scans: 1786, change: 1.8 },
    { country: "Australia", flag: "🇦🇺", percentage: 5.9, scans: 1463, change: 4.2 },
  ];

  const topPerformingCodes = [
    { name: "Winter Sale 2024", scans: 5642, change: 15.3, category: "Marketing" },
    { name: "Product Demo", scans: 4231, change: 8.7, category: "Product" },
    { name: "Support Contact", scans: 3894, change: -2.1, category: "Support" },
    { name: "App Download", scans: 3156, change: 12.4, category: "Product" },
    { name: "Event Registration", scans: 2847, change: 6.8, category: "Events" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 border-2 border-cyan-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Comprehensive insights into your QR code performance
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32 glass-hover">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-card border-glass-border">
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="glass-hover">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="glass-hover glow-cyan">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="glass-card p-1 h-auto">
          <TabsTrigger value="overview" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <BarChart3 className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="geography" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <Globe className="w-4 h-4 mr-2" />
            Geography
          </TabsTrigger>
          <TabsTrigger value="devices" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <Smartphone className="w-4 h-4 mr-2" />
            Devices
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <TrendingUp className="w-4 h-4 mr-2" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-7">
            <div className="lg:col-span-5">
              <Card className="glass-card border-2 border-cyan-400/20">
                <CardHeader>
                  <CardTitle className="text-gradient flex items-center justify-between">
                    <span>Scan Trends</span>
                    <Badge variant="secondary" className="glass-card">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +12.5% growth
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScansChart />
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="glass-card border-2 border-purple-400/20 h-full">
                <CardHeader>
                  <CardTitle className="text-gradient">Top Performers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topPerformingCodes.slice(0, 3).map((code, index) => (
                      <div key={index} className="p-3 glass-card glass-hover border">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-sm truncate">{code.name}</p>
                          <Badge variant="outline" className="text-xs">
                            {code.category}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {code.scans.toLocaleString()} scans
                          </span>
                          <span className={`text-xs ${code.change > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {code.change > 0 ? '+' : ''}{code.change}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="geography" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card className="glass-card border-2 border-emerald-400/20">
                <CardHeader>
                  <CardTitle className="text-gradient">Geographic Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {countryData.map((country, index) => (
                      <CountryStats key={index} {...country} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="glass-card border-2 border-yellow-400/20">
                <CardHeader>
                  <CardTitle className="text-gradient">Regional Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="glass-card p-4">
                    <h4 className="font-medium text-cyan-400 mb-2">Top Region</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🇺🇸</span>
                      <div>
                        <p className="font-medium">United States</p>
                        <p className="text-sm text-muted-foreground">35.2% of total scans</p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-4">
                    <h4 className="font-medium text-emerald-400 mb-2">Fastest Growing</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🇬🇧</span>
                      <div>
                        <p className="font-medium">United Kingdom</p>
                        <p className="text-sm text-emerald-400">+5.3% growth</p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-4">
                    <h4 className="font-medium text-purple-400 mb-2">Peak Hours</h4>
                    <p className="text-sm text-muted-foreground">Most scans occur between</p>
                    <p className="font-medium">2:00 PM - 6:00 PM EST</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="devices" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="glass-card border-2 border-cyan-400/20">
              <CardHeader>
                <CardTitle className="text-gradient">Device Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <DeviceChart />
              </CardContent>
            </Card>

            <Card className="glass-card border-2 border-purple-400/20">
              <CardHeader>
                <CardTitle className="text-gradient">Device Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deviceData.map((device, index) => (
                    <div key={index} className="flex items-center justify-between p-4 glass-card glass-hover border">
                      <div className="flex items-center gap-3">
                        <device.icon className={`w-6 h-6 ${device.color}`} />
                        <div>
                          <p className="font-medium">{device.device}</p>
                          <p className="text-sm text-muted-foreground">
                            {device.scans.toLocaleString()} scans
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gradient text-lg">{device.percentage}%</p>
                        <Progress value={device.percentage} className="w-16 h-2 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6 mt-6">
          <Card className="glass-card border-2 border-yellow-400/20">
            <CardHeader>
              <CardTitle className="text-gradient">Performance Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformingCodes.map((code, index) => (
                  <div key={index} className="flex items-center justify-between p-4 glass-card glass-hover border">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 flex items-center justify-center">
                        <span className="text-xs font-bold text-cyan-400">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{code.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {code.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {code.scans.toLocaleString()} scans
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        {code.change > 0 ? (
                          <TrendingUp className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-400" />
                        )}
                        <span className={`font-medium ${
                          code.change > 0 ? 'text-emerald-400' : 'text-red-400'
                        }`}>
                          {code.change > 0 ? '+' : ''}{code.change}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}