"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  BarChart3, 
  QrCode, 
  Settings, 
  LayoutDashboard, 
  Plus, 
  Menu,
  Zap,
  TrendingUp,
  User,
  Search
} from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const navigation = [
  {
    name: "Dashboard",
    id: "dashboard",
    icon: LayoutDashboard,
    description: "Overview & KPIs"
  },
  {
    name: "QR Codes",
    id: "codes",
    icon: QrCode,
    description: "Manage codes"
  },
  {
    name: "Analytics",
    id: "analytics",
    icon: BarChart3,
    description: "Performance data"
  },
  {
    name: "Generator",
    id: "create",
    icon: Plus,
    description: "Create new QR"
  },
  {
    name: "Settings",
    id: "settings",
    icon: Settings,
    description: "App preferences"
  },
];

const quickActions = [
  { name: "Create QR", icon: Plus, action: "create" },
  { name: "View Analytics", icon: TrendingUp, action: "analytics" },
  { name: "Settings", icon: Settings, action: "settings" },
];

export function GlassNavigation({ currentPage, onPageChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center glow-cyan">
          <QrCode className="w-5 h-5 text-black" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-gradient">QR Studio</h1>
          <p className="text-xs text-muted-foreground">Generate & Track</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 p-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground px-3 mb-4">
            MAIN MENU
          </p>
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-12 text-left group glass-hover",
                  isActive && "bg-primary/20 border border-primary/30 glow-cyan text-primary"
                )}
                onClick={() => {
                  onPageChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
              >
                <Icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                )} />
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    "font-medium transition-colors",
                    isActive ? "text-primary" : "text-foreground"
                  )}>
                    {item.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.description}
                  </div>
                </div>
              </Button>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 space-y-2">
          <p className="text-xs font-medium text-muted-foreground px-3 mb-4">
            QUICK ACTIONS
          </p>
          <div className="glass-card p-4 space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.name}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start gap-2 glass-hover"
                  onClick={() => {
                    onPageChange(action.action);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{action.name}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-white/10">
        <div className="glass-card p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
            <User className="w-4 h-4 text-black" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">Admin User</div>
            <div className="text-xs text-muted-foreground">QR Manager</div>
          </div>
          <Zap className="w-4 h-4 text-yellow-400" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 z-50">
        <div className="glass-card m-4 h-[calc(100vh-2rem)]">
          <NavContent />
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 glass-card m-4 mb-0 rounded-t-xl">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center glow-cyan">
              <QrCode className="w-5 h-5 text-black" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gradient">QR Studio</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="glass-hover">
              <Search className="w-5 h-5" />
            </Button>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="glass-hover">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0 glass-card border-glass-border">
                <NavContent />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Mobile spacer */}
      <div className="lg:hidden h-20" />
    </>
  );
}