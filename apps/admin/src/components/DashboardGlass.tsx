"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  QrCode, 
  Eye, 
  TrendingUp, 
  Users, 
  Globe, 
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Target,
  Calendar
} from "lucide-react";
import { ScansChart } from "./charts/ScansChart";
import { DeviceChart } from "./charts/DeviceChart";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface KPICardProps {
  title: string;
  value: string | number;
  change: number;
  changeText: string;
  icon: React.ComponentType<any>;
  color: "cyan" | "green" | "yellow" | "purple";
}

function KPICard({ title, value, change, changeText, icon: Icon, color }: KPICardProps) {
  const colorClasses = {
    cyan: "from-cyan-400/20 to-cyan-600/20 border-cyan-400/30",
    green: "from-emerald-400/20 to-emerald-600/20 border-emerald-400/30",
    yellow: "from-yellow-400/20 to-yellow-600/20 border-yellow-400/30",
    purple: "from-purple-400/20 to-purple-600/20 border-purple-400/30",
  };

  const iconColors = {
    cyan: "text-cyan-400",
    green: "text-emerald-400",
    yellow: "text-yellow-400",
    purple: "text-purple-400",
  };

  return (
    <Card className={`glass-card glass-hover bg-gradient-to-br ${colorClasses[color]} border-2`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-5 w-5 ${iconColors[color]}`} />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-gradient mb-2">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </div>
        <div className="flex items-center text-xs">
          {change >= 0 ? (
            <ArrowUpRight className="w-4 h-4 text-emerald-400 mr-1" />
          ) : (
            <ArrowDownRight className="w-4 h-4 text-red-400 mr-1" />
          )}
          <span className={change >= 0 ? "text-emerald-400" : "text-red-400"}>
            {Math.abs(change)}% {changeText}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface ActivityItemProps {
  action: string;
  user: string;
  code: string;
  time: string;
  type: "create" | "scan" | "edit" | "delete";
}

function ActivityItem({ action, user, code, time, type }: ActivityItemProps) {
  const typeIcons = {
    create: <QrCode className="w-4 h-4 text-cyan-400" />,
    scan: <Eye className="w-4 h-4 text-green-400" />,
    edit: <Activity className="w-4 h-4 text-yellow-400" />,
    delete: <Target className="w-4 h-4 text-red-400" />,
  };

  const typeColors = {
    create: "bg-cyan-400/20 border-cyan-400/30",
    scan: "bg-green-400/20 border-green-400/30",
    edit: "bg-yellow-400/20 border-yellow-400/30",
    delete: "bg-red-400/20 border-red-400/30",
  };

  return (
    <div className="flex items-center gap-4 p-3 glass-card glass-hover border">
      <div className={`p-2 rounded-lg ${typeColors[type]} border`}>
        {typeIcons[type]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{action}</p>
        <p className="text-xs text-muted-foreground">
          {user} • <span className="text-cyan-400">{code}</span>
        </p>
      </div>
      <div className="text-xs text-muted-foreground flex items-center gap-1">
        <Clock className="w-3 h-3" />
        {time}
      </div>
    </div>
  );
}

export function DashboardGlass() {
  const [timeRange, setTimeRange] = useState("7d");
  
  // Mock data - replace with actual Convex queries
  const kpis = [
    {
      title: "Total QR Codes",
      value: 247,
      change: 12.5,
      changeText: "from last month",
      icon: QrCode,
      color: "cyan" as const,
    },
    {
      title: "Total Scans",
      value: "18.2K",
      change: 8.3,
      changeText: "from last week",
      icon: Eye,
      color: "green" as const,
    },
    {
      title: "Active Users",
      value: 1429,
      change: 15.7,
      changeText: "from last month",
      icon: Users,
      color: "purple" as const,
    },
    {
      title: "Success Rate",
      value: "98.4%",
      change: 2.1,
      changeText: "improvement",
      icon: TrendingUp,
      color: "yellow" as const,
    },
  ];

  const recentActivity = [
    {
      action: "QR Code Created",
      user: "John Doe",
      code: "PROD-2024-001",
      time: "2 min ago",
      type: "create" as const,
    },
    {
      action: "Code Scanned",
      user: "Anonymous",
      code: "PROD-2024-001",
      time: "5 min ago",
      type: "scan" as const,
    },
    {
      action: "Settings Updated",
      user: "Jane Smith",
      code: "PROMO-WINTER",
      time: "12 min ago",
      type: "edit" as const,
    },
    {
      action: "QR Code Deleted",
      user: "Mike Johnson",
      code: "OLD-CAMPAIGN",
      time: "1 hour ago",
      type: "delete" as const,
    },
  ];

  const topPerformers = [
    { name: "PROD-2024-001", scans: 2847, growth: 12.5 },
    { name: "WINTER-SALE", scans: 1923, growth: 8.7 },
    { name: "APP-DOWNLOAD", scans: 1456, growth: -3.2 },
    { name: "SUPPORT-LINK", scans: 987, growth: 15.8 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card p-6 border-2 border-cyan-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-2">
              Dashboard Overview
            </h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Last updated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant={timeRange === "24h" ? "default" : "ghost"}
              size="sm"
              onClick={() => setTimeRange("24h")}
              className="glass-hover"
            >
              24h
            </Button>
            <Button
              variant={timeRange === "7d" ? "default" : "ghost"}
              size="sm"
              onClick={() => setTimeRange("7d")}
              className="glass-hover"
            >
              7d
            </Button>
            <Button
              variant={timeRange === "30d" ? "default" : "ghost"}
              size="sm"
              onClick={() => setTimeRange("30d")}
              className="glass-hover"
            >
              30d
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Scans Chart */}
        <div className="lg:col-span-4">
          <Card className="glass-card border-2 border-cyan-400/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-gradient">Scan Analytics</CardTitle>
                <Badge variant="secondary" className="glass-card">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12.5%
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ScansChart />
            </CardContent>
          </Card>
        </div>

        {/* Device Chart */}
        <div className="lg:col-span-3">
          <Card className="glass-card border-2 border-purple-400/20">
            <CardHeader>
              <CardTitle className="text-gradient">Device Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <DeviceChart />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card className="glass-card border-2 border-emerald-400/20">
          <CardHeader>
            <CardTitle className="text-gradient flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((item, index) => (
                <ActivityItem key={index} {...item} />
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 glass-hover">
              View All Activity
            </Button>
          </CardContent>
        </Card>

        {/* Top Performers */}
        <Card className="glass-card border-2 border-yellow-400/20">
          <CardHeader>
            <CardTitle className="text-gradient flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              Top Performers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformers.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 glass-card glass-hover border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 flex items-center justify-center">
                      <span className="text-xs font-bold text-cyan-400">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.scans.toLocaleString()} scans
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.growth >= 0 ? (
                      <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`text-xs font-medium ${
                      item.growth >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}>
                      {Math.abs(item.growth)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 glass-hover">
              View All Codes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}