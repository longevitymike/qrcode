"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Activity, 
  QrCode, 
  TrendingUp, 
  Users,
  Plus
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  // Fetch data from Convex (will be undefined initially if no data)
  const qrCodes = useQuery(api.qrCodes.list, {});
  
  const stats = {
    totalQrCodes: qrCodes?.length || 0,
    activeQrCodes: qrCodes?.filter(qr => qr.isActive).length || 0,
    totalScans: qrCodes?.reduce((sum, qr) => sum + qr.scanCount, 0) || 0,
    avgScansPerCode: qrCodes && qrCodes.length > 0 
      ? Math.round(qrCodes.reduce((sum, qr) => sum + qr.scanCount, 0) / qrCodes.length)
      : 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-cyan-900">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black/90 via-gray-900/90 to-cyan-900/50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(0,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(0,229,255,0.08),transparent_50%)]" />
      </div>

      <div className="relative z-10 p-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              QR Code Dashboard
            </h1>
            <p className="text-cyan-400/80">
              Manage and track your dynamic QR codes
            </p>
          </div>
          <Link href="/create">
            <Button className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-semibold px-6 py-2 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300 flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create QR Code
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {/* Total QR Codes */}
          <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl hover:bg-black/50 transition-all hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-cyan-100">
                Total QR Codes
              </CardTitle>
              <QrCode className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {stats.totalQrCodes}
              </div>
              <p className="text-xs text-cyan-400/60">
                {stats.activeQrCodes} active
              </p>
            </CardContent>
          </Card>

          {/* Active QR Codes */}
          <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl hover:bg-black/50 transition-all hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-cyan-100">
                Active Codes
              </CardTitle>
              <Activity className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {stats.activeQrCodes}
              </div>
              <p className="text-xs text-cyan-400/60">
                {stats.totalQrCodes > 0 
                  ? `${Math.round((stats.activeQrCodes / stats.totalQrCodes) * 100)}% of total`
                  : 'No codes yet'}
              </p>
            </CardContent>
          </Card>

          {/* Total Scans */}
          <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl hover:bg-black/50 transition-all hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-cyan-100">
                Total Scans
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {stats.totalScans}
              </div>
              <p className="text-xs text-cyan-400/60">
                All time scans
              </p>
            </CardContent>
          </Card>

          {/* Average Scans */}
          <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl hover:bg-black/50 transition-all hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-cyan-100">
                Avg Scans/Code
              </CardTitle>
              <Users className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {stats.avgScansPerCode}
              </div>
              <p className="text-xs text-cyan-400/60">
                Per QR code
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent QR Codes */}
        <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-white">
              Recent QR Codes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {qrCodes && qrCodes.length > 0 ? (
              <div className="space-y-4">
                {qrCodes.slice(0, 5).map((qr) => (
                  <div
                    key={qr._id}
                    className="flex items-center justify-between p-4 rounded-lg bg-black/20 hover:bg-black/30 transition-colors border border-cyan-500/10"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-cyan-500/10 rounded-lg">
                        <QrCode className="h-5 w-5 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {qr.slug}
                        </p>
                        <p className="text-xs text-cyan-400/60">
                          {qr.targetUrl}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-white">
                        {qr.scanCount} scans
                      </p>
                      <p className="text-xs text-cyan-400/60">
                        {qr.isActive ? 'Active' : 'Inactive'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <QrCode className="h-12 w-12 text-cyan-500/30 mx-auto mb-4" />
                <p className="text-cyan-100/60 mb-2">No QR codes yet</p>
                <p className="text-cyan-400/40 text-sm mb-6">
                  Create your first QR code to get started
                </p>
                <Link href="/create">
                  <Button className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-semibold px-6 py-2 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300 flex items-center gap-2 mx-auto">
                    <Plus className="h-4 w-4" />
                    Create Your First QR Code
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}