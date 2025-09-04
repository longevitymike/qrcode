import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScansChart } from './charts/ScansChart';
import { DeviceChart } from './charts/DeviceChart';
import { CountryList } from './CountryList';
import { ArrowLeft, Copy, ExternalLink, Edit, Download, BarChart3 } from 'lucide-react';
import { analyticsData, detailDeviceData, detailCountryData } from '../constants/mockData';
import { copyToClipboard, getStatusBadgeStyles } from '../utils/helpers';

interface QRCodeDetailProps {
  codeId: string;
  onBack?: () => void;
}

export function QRCodeDetail({ codeId, onBack }: QRCodeDetailProps) {
  const [isEnabled, setIsEnabled] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [destination, setDestination] = useState('https://example.com/product-launch');

  // Mock data for the QR code
  const qrCode = {
    id: codeId,
    name: 'Product Launch Campaign',
    slug: 'product-launch-2024',
    status: 'active' as const,
    totalScans: 8547,
    createdAt: '2024-01-15',
    updatedAt: '2024-02-12',
    destination: destination,
    shortUrl: 'https://qr.yp/pl24'
  };



  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-yp-text-primary">{qrCode.name}</h1>
          <p className="text-yp-text-secondary mt-1">/{qrCode.slug}</p>
        </div>
        <Badge 
          variant="outline" 
          className={`border ${getStatusBadgeStyles(qrCode.status)}`}
        >
          {qrCode.status.charAt(0).toUpperCase() + qrCode.status.slice(1)}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Metadata */}
        <div className="space-y-6">
          {/* QR Code Info */}
          <Card className="bg-yp-surface border-yp-border">
            <CardHeader>
              <CardTitle className="text-yp-text-primary">QR Code Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-yp-text-secondary">Short URL</label>
                <div className="flex items-center gap-2 mt-1">
                  <Input 
                    value={qrCode.shortUrl} 
                    readOnly 
                    className="bg-yp-bg border-yp-border text-yp-text-primary"
                  />
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => copyToClipboard(qrCode.shortUrl)}
                    className="border-yp-border"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-yp-text-secondary">Enabled</label>
                <Switch 
                  checked={isEnabled} 
                  onCheckedChange={setIsEnabled}
                />
              </div>

              <div className="pt-2 border-t border-yp-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-yp-text-secondary">Created</span>
                    <p className="text-yp-text-primary font-medium">
                      {new Date(qrCode.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-yp-text-secondary">Updated</span>
                    <p className="text-yp-text-primary font-medium">
                      {new Date(qrCode.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* QR Code Preview */}
          <Card className="bg-yp-surface border-yp-border">
            <CardHeader>
              <CardTitle className="text-yp-text-primary">QR Code Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-white p-6 rounded-lg border-2 border-yp-accent/20 hover:border-yp-accent transition-colors">
                <div className="w-32 h-32 mx-auto bg-black rounded-lg flex items-center justify-center">
                  {/* This would be replaced with actual QR code generation */}
                  <div className="text-white text-xs text-center">QR CODE<br/>PREVIEW</div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" className="flex-1 border-yp-border">
                  <Download className="w-4 h-4 mr-2" />
                  SVG
                </Button>
                <Button variant="outline" className="flex-1 border-yp-border">
                  <Download className="w-4 h-4 mr-2" />
                  PNG
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Tabs */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="analytics" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-yp-surface border border-yp-border">
              <TabsTrigger value="analytics" className="data-[state=active]:bg-yp-accent data-[state=active]:text-yp-bg">
                Analytics
              </TabsTrigger>
              <TabsTrigger value="destination" className="data-[state=active]:bg-yp-accent data-[state=active]:text-yp-bg">
                Destination
              </TabsTrigger>
              <TabsTrigger value="assets" className="data-[state=active]:bg-yp-accent data-[state=active]:text-yp-bg">
                Assets
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analytics" className="space-y-6">
              <Card className="bg-yp-surface border-yp-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yp-text-primary">
                    <BarChart3 className="w-4 h-4" />
                    Scans Last 30 Days
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScansChart data={analyticsData} title="" className="border-0 bg-transparent p-0" />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DeviceChart data={detailDeviceData} size="sm" />
                <CountryList data={detailCountryData} showScans />
              </div>
            </TabsContent>

            <TabsContent value="destination" className="space-y-6">
              <Card className="bg-yp-surface border-yp-border">
                <CardHeader>
                  <CardTitle className="text-yp-text-primary">Destination URL</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-yp-text-secondary">Current URL</label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input 
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        disabled={!isEditing}
                        className="bg-yp-bg border-yp-border text-yp-text-primary"
                      />
                      <Button 
                        variant="outline"
                        onClick={() => window.open(destination, '_blank')}
                        className="border-yp-border"
                        disabled={isEditing}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {isEditing ? (
                      <>
                        <Button 
                          onClick={() => setIsEditing(false)}
                          className="bg-yp-accent text-yp-bg hover:bg-yp-accent/90"
                        >
                          Save Changes
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsEditing(false)}
                          className="border-yp-border"
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button 
                        variant="outline" 
                        onClick={() => setIsEditing(true)}
                        className="border-yp-border"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit URL
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="assets" className="space-y-6">
              <Card className="bg-yp-surface border-yp-border">
                <CardHeader>
                  <CardTitle className="text-yp-text-primary">Download Assets</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="h-16 border-yp-border">
                      <div className="text-center">
                        <Download className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-sm">Download SVG</div>
                        <div className="text-xs text-yp-text-secondary">Vector format</div>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-16 border-yp-border">
                      <div className="text-center">
                        <Download className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-sm">Download PNG</div>
                        <div className="text-xs text-yp-text-secondary">High resolution</div>
                      </div>
                    </Button>
                  </div>
                  
                  <div className="pt-4 border-t border-yp-border">
                    <h4 className="text-sm font-medium text-yp-text-primary mb-2">PNG Options</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {['256x256', '512x512', '1024x1024', '2048x2048'].map((size) => (
                        <Button key={size} variant="outline" size="sm" className="border-yp-border">
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}