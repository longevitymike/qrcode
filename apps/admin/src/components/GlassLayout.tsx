"use client";

import { useState } from "react";
import { GlassNavigation } from "./GlassNavigation";
import { DashboardGlass } from "./DashboardGlass";
import { QRCodesGlass } from "./QRCodesGlass";
import { AnalyticsGlass } from "./AnalyticsGlass";
import { QRGeneratorGlass } from "./QRGeneratorGlass";
import { SettingsGlass } from "./SettingsGlass";
import { Page } from "@/types";

export function GlassLayout() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardGlass />;
      case "codes":
        return <QRCodesGlass />;
      case "analytics":
        return <AnalyticsGlass />;
      case "create":
        return <QRGeneratorGlass />;
      case "settings":
        return <SettingsGlass />;
      default:
        return <DashboardGlass />;
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-300/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Navigation */}
      <GlassNavigation currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Main Content */}
      <div className="lg:pl-80">
        <main className="p-4 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}