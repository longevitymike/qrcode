import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { 
  Search, 
  Menu, 
  BarChart3, 
  QrCode, 
  Settings, 
  Bell,
  ChevronLeft,
  Home,
  List,
  Plus
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPage?: string;
  onPageChange?: (page: string) => void;
}

export function DashboardLayout({ children, currentPage = 'dashboard', onPageChange }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'codes', label: 'QR Codes', icon: QrCode },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-yp-bg flex">
      {/* Sidebar */}
      <div 
        className={`transition-all duration-300 border-r border-yp-border bg-yp-surface flex flex-col ${
          sidebarCollapsed ? 'w-[72px]' : 'w-[240px]'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-yp-border">
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yp-accent rounded-md flex items-center justify-center">
                <QrCode className="w-4 h-4 text-yp-bg" />
              </div>
              <span className="font-semibold text-yp-text-primary">YP QR</span>
            </div>
          ) : (
            <div className="w-8 h-8 bg-yp-accent rounded-md flex items-center justify-center mx-auto">
              <QrCode className="w-4 h-4 text-yp-bg" />
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange?.(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-yp-accent text-yp-bg'
                    : 'text-yp-text-secondary hover:text-yp-text-primary hover:bg-yp-border'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <div className="p-4 border-t border-yp-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center text-yp-text-secondary hover:text-yp-text-primary"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
            {!sidebarCollapsed && <span className="ml-2 text-sm">Collapse</span>}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-yp-border bg-yp-surface flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yp-text-secondary" />
              <Input 
                placeholder="Search QR codes..." 
                className="pl-10 bg-yp-bg border-yp-border text-yp-text-primary placeholder:text-yp-text-secondary"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {onPageChange && (
              <Button 
                onClick={() => onPageChange('create')}
                className="bg-yp-accent text-yp-bg hover:bg-yp-accent/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create QR Code
              </Button>
            )}
            
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4 text-yp-text-secondary" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/avatars/01.png" alt="@user" />
                    <AvatarFallback className="bg-yp-accent text-yp-bg">JD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}