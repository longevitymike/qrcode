"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  User,
  Bell,
  Shield,
  Palette,
  Download,
  Upload,
  Trash2,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  Key,
  Database,
  Globe,
  Zap,
  AlertTriangle,
  Check,
  X,
  Info,
  Monitor,
  Moon,
  Sun
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface SettingsSectionProps {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  children: React.ReactNode;
}

function SettingsSection({ title, description, icon: Icon, color, children }: SettingsSectionProps) {
  return (
    <Card className="glass-card border-2 border-white/10">
      <CardHeader>
        <CardTitle className="text-gradient flex items-center gap-2">
          <Icon className={`w-5 h-5 ${color}`} />
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
      </CardContent>
    </Card>
  );
}

export function SettingsGlass() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    marketing: false,
    security: true,
  });
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("en");
  const [timezone, setTimezone] = useState("UTC");
  const [autoSave, setAutoSave] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@qrstudio.com",
    company: "QR Studio Inc.",
    role: "Administrator",
    bio: "QR code generation and management specialist with focus on analytics and user experience.",
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    sessionTimeout: "30",
    apiAccess: true,
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handleProfileChange = (key: string, value: string) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const handleSecurityChange = (key: string, value: string | boolean) => {
    setSecurity(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 border-2 border-cyan-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-2">Settings</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Manage your account preferences and application settings
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass-hover">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset to Default
            </Button>
            <Button className="glow-cyan glass-hover">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="glass-card p-1 h-auto">
          <TabsTrigger value="profile" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <Shield className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="appearance" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <Palette className="w-4 h-4 mr-2" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="advanced" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
            <Database className="w-4 h-4 mr-2" />
            Advanced
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6 mt-6">
          <SettingsSection
            title="Profile Information"
            description="Update your personal information and profile details"
            icon={User}
            color="text-cyan-400"
          >
            <div className="flex items-center gap-6">
              <Avatar className="w-20 h-20">
                <AvatarImage className="bg-gradient-to-br from-cyan-400 to-cyan-600" />
                <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-cyan-600 text-black font-bold text-xl">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button variant="outline" className="glass-hover">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Avatar
                </Button>
                <Button variant="ghost" size="sm" className="glass-hover text-muted-foreground">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-cyan-400">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => handleProfileChange("name", e.target.value)}
                  className="glass-hover"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-cyan-400">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleProfileChange("email", e.target.value)}
                  className="glass-hover"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company" className="text-cyan-400">Company</Label>
                <Input
                  id="company"
                  value={profile.company}
                  onChange={(e) => handleProfileChange("company", e.target.value)}
                  className="glass-hover"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="text-cyan-400">Role</Label>
                <Select value={profile.role} onValueChange={(value) => handleProfileChange("role", value)}>
                  <SelectTrigger className="glass-hover">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-glass-border">
                    <SelectItem value="Administrator">Administrator</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                    <SelectItem value="Editor">Editor</SelectItem>
                    <SelectItem value="Viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio" className="text-cyan-400">Bio</Label>
              <Textarea
                id="bio"
                value={profile.bio}
                onChange={(e) => handleProfileChange("bio", e.target.value)}
                className="glass-hover"
                rows={3}
                placeholder="Tell us about yourself..."
              />
            </div>
          </SettingsSection>

          <SettingsSection
            title="Account Status"
            description="Your current account status and subscription details"
            icon={Zap}
            color="text-yellow-400"
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div className="glass-card p-4 border border-emerald-400/30">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="font-medium text-emerald-400">Pro Plan</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Unlimited QR codes with advanced analytics
                </p>
              </div>
              <div className="glass-card p-4 border border-cyan-400/30">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span className="font-medium">Storage</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  2.4 GB / 10 GB used
                </p>
              </div>
              <div className="glass-card p-4 border border-purple-400/30">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-4 h-4 text-purple-400" />
                  <span className="font-medium">API Calls</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  8,456 / 50,000 this month
                </p>
              </div>
            </div>
          </SettingsSection>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 mt-6">
          <SettingsSection
            title="Email Notifications"
            description="Control what email notifications you receive"
            icon={Bell}
            color="text-green-400"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 glass-card border">
                <div>
                  <p className="font-medium">QR Code Scans</p>
                  <p className="text-sm text-muted-foreground">
                    Get notified when your QR codes are scanned
                  </p>
                </div>
                <Switch
                  checked={notifications.email}
                  onCheckedChange={(checked) => handleNotificationChange("email", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between p-3 glass-card border">
                <div>
                  <p className="font-medium">Weekly Reports</p>
                  <p className="text-sm text-muted-foreground">
                    Receive weekly analytics summaries
                  </p>
                </div>
                <Switch
                  checked={notifications.push}
                  onCheckedChange={(checked) => handleNotificationChange("push", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between p-3 glass-card border">
                <div>
                  <p className="font-medium">Marketing Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Product updates and promotional content
                  </p>
                </div>
                <Switch
                  checked={notifications.marketing}
                  onCheckedChange={(checked) => handleNotificationChange("marketing", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between p-3 glass-card border border-red-400/30">
                <div>
                  <p className="font-medium">Security Alerts</p>
                  <p className="text-sm text-muted-foreground">
                    Important security notifications (recommended)
                  </p>
                </div>
                <Switch
                  checked={notifications.security}
                  onCheckedChange={(checked) => handleNotificationChange("security", checked)}
                />
              </div>
            </div>
          </SettingsSection>

          <SettingsSection
            title="Notification Preferences"
            description="Customize how and when you receive notifications"
            icon={Settings}
            color="text-purple-400"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-purple-400">Frequency</Label>
                <Select defaultValue="instant">
                  <SelectTrigger className="glass-hover">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-glass-border">
                    <SelectItem value="instant">Instant</SelectItem>
                    <SelectItem value="hourly">Hourly Digest</SelectItem>
                    <SelectItem value="daily">Daily Digest</SelectItem>
                    <SelectItem value="weekly">Weekly Digest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-purple-400">Quiet Hours</Label>
                <Select defaultValue="none">
                  <SelectTrigger className="glass-hover">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-glass-border">
                    <SelectItem value="none">No Quiet Hours</SelectItem>
                    <SelectItem value="evening">6 PM - 8 AM</SelectItem>
                    <SelectItem value="night">10 PM - 6 AM</SelectItem>
                    <SelectItem value="custom">Custom Hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SettingsSection>
        </TabsContent>

        <TabsContent value="security" className="space-y-6 mt-6">
          <SettingsSection
            title="Account Security"
            description="Manage your account security settings and authentication"
            icon={Shield}
            color="text-red-400"
          >
            <Alert className="glass-card border-emerald-400/30">
              <Check className="h-4 w-4 text-emerald-400" />
              <AlertDescription className="text-emerald-400">
                Your account is secure. Two-factor authentication is enabled.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 glass-card border border-emerald-400/30">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="default" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                    Enabled
                  </Badge>
                  <Switch
                    checked={security.twoFactor}
                    onCheckedChange={(checked) => handleSecurityChange("twoFactor", checked)}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-3 glass-card border">
                <div>
                  <p className="font-medium">API Access</p>
                  <p className="text-sm text-muted-foreground">
                    Allow API access to your account
                  </p>
                </div>
                <Switch
                  checked={security.apiAccess}
                  onCheckedChange={(checked) => handleSecurityChange("apiAccess", checked)}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-red-400">Session Timeout</Label>
                <Select 
                  value={security.sessionTimeout} 
                  onValueChange={(value) => handleSecurityChange("sessionTimeout", value)}
                >
                  <SelectTrigger className="glass-hover">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-glass-border">
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="240">4 hours</SelectItem>
                    <SelectItem value="never">Never</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SettingsSection>

          <SettingsSection
            title="Password & Authentication"
            description="Update your password and manage authentication methods"
            icon={Key}
            color="text-yellow-400"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password" className="text-yellow-400">Current Password</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter current password"
                    className="glass-hover pr-10"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="new-password" className="text-yellow-400">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="Enter new password"
                    className="glass-hover"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="text-yellow-400">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm new password"
                    className="glass-hover"
                  />
                </div>
              </div>

              <Button className="glass-hover glow-cyan">
                <Save className="w-4 h-4 mr-2" />
                Update Password
              </Button>
            </div>
          </SettingsSection>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6 mt-6">
          <SettingsSection
            title="Theme Preferences"
            description="Customize the look and feel of your dashboard"
            icon={Palette}
            color="text-cyan-400"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-cyan-400">Theme</Label>
                <div className="grid gap-3 grid-cols-3">
                  <div
                    className={`p-4 glass-card glass-hover border-2 cursor-pointer transition-all text-center ${
                      theme === "dark" ? "border-cyan-400/50 glow-cyan" : "border-white/10"
                    }`}
                    onClick={() => setTheme("dark")}
                  >
                    <Moon className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                    <p className="text-sm font-medium">Dark</p>
                  </div>
                  <div
                    className={`p-4 glass-card glass-hover border-2 cursor-pointer transition-all text-center ${
                      theme === "light" ? "border-cyan-400/50 glow-cyan" : "border-white/10"
                    }`}
                    onClick={() => setTheme("light")}
                  >
                    <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
                    <p className="text-sm font-medium">Light</p>
                  </div>
                  <div
                    className={`p-4 glass-card glass-hover border-2 cursor-pointer transition-all text-center ${
                      theme === "system" ? "border-cyan-400/50 glow-cyan" : "border-white/10"
                    }`}
                    onClick={() => setTheme("system")}
                  >
                    <Monitor className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                    <p className="text-sm font-medium">System</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-cyan-400">Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="glass-hover">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-glass-border">
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                      <SelectItem value="ja">Japanese</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-cyan-400">Timezone</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger className="glass-hover">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-glass-border">
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="EST">Eastern Time</SelectItem>
                      <SelectItem value="PST">Pacific Time</SelectItem>
                      <SelectItem value="CET">Central European</SelectItem>
                      <SelectItem value="JST">Japan Standard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </SettingsSection>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6 mt-6">
          <SettingsSection
            title="Application Settings"
            description="Advanced settings for power users"
            icon={Database}
            color="text-purple-400"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 glass-card border">
                <div>
                  <p className="font-medium">Auto-save Changes</p>
                  <p className="text-sm text-muted-foreground">
                    Automatically save changes as you make them
                  </p>
                </div>
                <Switch
                  checked={autoSave}
                  onCheckedChange={setAutoSave}
                />
              </div>

              <div className="flex items-center justify-between p-3 glass-card border">
                <div>
                  <p className="font-medium">Analytics Tracking</p>
                  <p className="text-sm text-muted-foreground">
                    Help improve the app by sharing usage analytics
                  </p>
                </div>
                <Switch
                  checked={analytics}
                  onCheckedChange={setAnalytics}
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-medium text-purple-400">Data Management</h4>
                <div className="grid gap-3 md:grid-cols-2">
                  <Button variant="outline" className="glass-hover">
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
                  </Button>
                  <Button variant="outline" className="glass-hover">
                    <Upload className="w-4 h-4 mr-2" />
                    Import Data
                  </Button>
                </div>
              </div>

              <Separator />

              <Alert className="glass-card border-red-400/30">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <AlertDescription className="text-red-400">
                  Danger Zone: These actions cannot be undone.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <Button variant="outline" className="w-full glass-hover border-red-400/30 text-red-400 hover:bg-red-400/10">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reset All Settings
                </Button>
                <Button variant="outline" className="w-full glass-hover border-red-400/30 text-red-400 hover:bg-red-400/10">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </div>
          </SettingsSection>

          <SettingsSection
            title="API & Integrations"
            description="Manage API keys and third-party integrations"
            icon={Key}
            color="text-green-400"
          >
            <div className="space-y-4">
              <div className="glass-card p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-green-400">API Key</h4>
                  <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-500/30">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    value="qr_sk_1234567890abcdef..."
                    readOnly
                    className="font-mono text-sm glass-hover"
                  />
                  <Button size="sm" variant="outline" className="glass-hover">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="glass-hover">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate Key
                </Button>
                <Button variant="outline" className="glass-hover">
                  <Eye className="w-4 h-4 mr-2" />
                  View Usage
                </Button>
              </div>
            </div>
          </SettingsSection>
        </TabsContent>
      </Tabs>
    </div>
  );
}