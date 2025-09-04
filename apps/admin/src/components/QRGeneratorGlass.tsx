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
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  QrCode, 
  Download, 
  Share,
  Copy,
  Eye,
  Settings,
  Palette,
  Image,
  Link,
  Sparkles,
  Zap,
  Save,
  RefreshCw,
  Check,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  MapPin,
  Wifi
} from "lucide-react";

interface QRTypeOption {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  fields: string[];
}

const qrTypes: QRTypeOption[] = [
  {
    id: "url",
    name: "Website URL",
    description: "Link to any website or webpage",
    icon: Link,
    color: "text-cyan-400",
    fields: ["url"]
  },
  {
    id: "text",
    name: "Plain Text",
    description: "Simple text message",
    icon: FileText,
    color: "text-green-400",
    fields: ["text"]
  },
  {
    id: "email",
    name: "Email",
    description: "Email address with subject and body",
    icon: Mail,
    color: "text-yellow-400",
    fields: ["email", "subject", "body"]
  },
  {
    id: "phone",
    name: "Phone Number",
    description: "Phone number for calling",
    icon: Phone,
    color: "text-purple-400",
    fields: ["phone"]
  },
  {
    id: "wifi",
    name: "WiFi Network",
    description: "WiFi network credentials",
    icon: Wifi,
    color: "text-blue-400",
    fields: ["ssid", "password", "security"]
  },
  {
    id: "location",
    name: "Location",
    description: "Geographic coordinates",
    icon: MapPin,
    color: "text-red-400",
    fields: ["latitude", "longitude", "label"]
  }
];

const shapePresets = [
  { id: "classic", name: "Classic Square", preview: "⬛" },
  { id: "rounded", name: "Rounded Corners", preview: "◼" },
  { id: "dots", name: "Dot Pattern", preview: "⚫" },
  { id: "circles", name: "Circle Modules", preview: "●" }
];

const colorPresets = [
  { id: "classic", name: "Classic", fg: "#000000", bg: "#FFFFFF" },
  { id: "cyan", name: "Cyan Glow", fg: "#00FFFF", bg: "#0D1321" },
  { id: "neon", name: "Neon Green", fg: "#00FF41", bg: "#000000" },
  { id: "sunset", name: "Sunset", fg: "#FF6B35", bg: "#F7931E" },
  { id: "ocean", name: "Ocean Blue", fg: "#0077BE", bg: "#00A8CC" }
];

export function QRGeneratorGlass() {
  const [selectedType, setSelectedType] = useState<string>("url");
  const [formData, setFormData] = useState<Record<string, string>>({
    url: "https://example.com",
    name: "My QR Code",
    text: "",
    email: "",
    subject: "",
    body: "",
    phone: "",
    ssid: "",
    password: "",
    security: "WPA",
    latitude: "",
    longitude: "",
    label: ""
  });
  const [logoEnabled, setLogoEnabled] = useState(false);
  const [logoSize, setLogoSize] = useState([20]);
  const [selectedShape, setSelectedShape] = useState("classic");
  const [selectedColor, setSelectedColor] = useState("classic");
  const [errorCorrection, setErrorCorrection] = useState("M");
  const [size, setSize] = useState([256]);
  const [activeTab, setActiveTab] = useState("content");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const currentType = qrTypes.find(type => type.id === selectedType) || qrTypes[0];
  const currentColorPreset = colorPresets.find(preset => preset.id === selectedColor) || colorPresets[0];

  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateQRCode = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsGenerating(false);
    setIsGenerated(true);
  };

  const renderFieldInputs = () => {
    return currentType.fields.map(field => {
      switch (field) {
        case "url":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-cyan-400">Website URL</Label>
              <Input
                id={field}
                type="url"
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="https://example.com"
                className="glass-hover"
              />
            </div>
          );
        case "text":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-green-400">Text Content</Label>
              <Textarea
                id={field}
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="Enter your text message..."
                rows={4}
                className="glass-hover"
              />
            </div>
          );
        case "email":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-yellow-400">Email Address</Label>
              <Input
                id={field}
                type="email"
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="contact@example.com"
                className="glass-hover"
              />
            </div>
          );
        case "subject":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-yellow-400">Subject (Optional)</Label>
              <Input
                id={field}
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="Email subject"
                className="glass-hover"
              />
            </div>
          );
        case "body":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-yellow-400">Message (Optional)</Label>
              <Textarea
                id={field}
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="Email message..."
                rows={3}
                className="glass-hover"
              />
            </div>
          );
        case "phone":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-purple-400">Phone Number</Label>
              <Input
                id={field}
                type="tel"
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="glass-hover"
              />
            </div>
          );
        case "ssid":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-blue-400">Network Name (SSID)</Label>
              <Input
                id={field}
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="MyWiFiNetwork"
                className="glass-hover"
              />
            </div>
          );
        case "password":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-blue-400">Password</Label>
              <Input
                id={field}
                type="password"
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="WiFi password"
                className="glass-hover"
              />
            </div>
          );
        case "security":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-blue-400">Security Type</Label>
              <Select value={formData[field]} onValueChange={(value) => handleFieldChange(field, value)}>
                <SelectTrigger className="glass-hover">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card border-glass-border">
                  <SelectItem value="WPA">WPA/WPA2</SelectItem>
                  <SelectItem value="WEP">WEP</SelectItem>
                  <SelectItem value="nopass">No Password</SelectItem>
                </SelectContent>
              </Select>
            </div>
          );
        case "latitude":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-red-400">Latitude</Label>
              <Input
                id={field}
                type="number"
                step="any"
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="37.7749"
                className="glass-hover"
              />
            </div>
          );
        case "longitude":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-red-400">Longitude</Label>
              <Input
                id={field}
                type="number"
                step="any"
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="-122.4194"
                className="glass-hover"
              />
            </div>
          );
        case "label":
          return (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="text-red-400">Location Label (Optional)</Label>
              <Input
                id={field}
                value={formData[field]}
                onChange={(e) => handleFieldChange(field, e.target.value)}
                placeholder="My Location"
                className="glass-hover"
              />
            </div>
          );
        default:
          return null;
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 border-2 border-cyan-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-2">QR Code Generator</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Create custom QR codes with advanced styling options
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass-hover" disabled={!isGenerated}>
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button 
              onClick={generateQRCode}
              disabled={isGenerating}
              className="glow-cyan glass-hover"
            >
              {isGenerating ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Zap className="w-4 h-4 mr-2" />
              )}
              {isGenerating ? "Generating..." : "Generate QR Code"}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Configuration Panel */}
        <div className="lg:col-span-2">
          <Card className="glass-card border-2 border-white/10">
            <CardHeader>
              <CardTitle className="text-gradient flex items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400" />
                Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="glass-card p-1 h-auto mb-6">
                  <TabsTrigger value="content" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
                    <FileText className="w-4 h-4 mr-2" />
                    Content
                  </TabsTrigger>
                  <TabsTrigger value="design" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
                    <Palette className="w-4 h-4 mr-2" />
                    Design
                  </TabsTrigger>
                  <TabsTrigger value="advanced" className="data-[state=active]:glass-card data-[state=active]:glow-cyan">
                    <Settings className="w-4 h-4 mr-2" />
                    Advanced
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="content" className="space-y-6">
                  {/* QR Code Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-cyan-400">QR Code Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="Enter a name for your QR code"
                      className="glass-hover"
                    />
                  </div>

                  {/* QR Code Type Selection */}
                  <div className="space-y-4">
                    <Label className="text-cyan-400">Content Type</Label>
                    <div className="grid gap-3 md:grid-cols-2">
                      {qrTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <div
                            key={type.id}
                            className={`p-4 glass-card glass-hover border-2 cursor-pointer transition-all ${
                              selectedType === type.id 
                                ? "border-cyan-400/50 bg-cyan-400/10 glow-cyan" 
                                : "border-white/10"
                            }`}
                            onClick={() => setSelectedType(type.id)}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className={`w-6 h-6 ${type.color}`} />
                              <div>
                                <h3 className="font-medium">{type.name}</h3>
                                <p className="text-xs text-muted-foreground">{type.description}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic Fields */}
                  <div className="space-y-4">
                    {renderFieldInputs()}
                  </div>
                </TabsContent>

                <TabsContent value="design" className="space-y-6">
                  {/* Color Presets */}
                  <div className="space-y-4">
                    <Label className="text-cyan-400">Color Theme</Label>
                    <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
                      {colorPresets.map((preset) => (
                        <div
                          key={preset.id}
                          className={`p-3 glass-card glass-hover border-2 cursor-pointer transition-all ${
                            selectedColor === preset.id 
                              ? "border-cyan-400/50 glow-cyan" 
                              : "border-white/10"
                          }`}
                          onClick={() => setSelectedColor(preset.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                              <div 
                                className="w-4 h-4 rounded-sm border border-white/20"
                                style={{ backgroundColor: preset.fg }}
                              />
                              <div 
                                className="w-4 h-4 rounded-sm border border-white/20"
                                style={{ backgroundColor: preset.bg }}
                              />
                            </div>
                            <span className="text-sm font-medium">{preset.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shape Presets */}
                  <div className="space-y-4">
                    <Label className="text-cyan-400">Shape Style</Label>
                    <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
                      {shapePresets.map((shape) => (
                        <div
                          key={shape.id}
                          className={`p-3 glass-card glass-hover border-2 cursor-pointer transition-all text-center ${
                            selectedShape === shape.id 
                              ? "border-cyan-400/50 glow-cyan" 
                              : "border-white/10"
                          }`}
                          onClick={() => setSelectedShape(shape.id)}
                        >
                          <div className="text-2xl mb-2">{shape.preview}</div>
                          <p className="text-xs font-medium">{shape.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Logo Settings */}
                  <div className="space-y-4 glass-card p-4 border">
                    <div className="flex items-center justify-between">
                      <Label className="text-cyan-400">Include Logo</Label>
                      <Switch
                        checked={logoEnabled}
                        onCheckedChange={setLogoEnabled}
                      />
                    </div>
                    {logoEnabled && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label className="text-sm">Logo Size: {logoSize[0]}%</Label>
                          <Slider
                            value={logoSize}
                            onValueChange={setLogoSize}
                            max={30}
                            min={10}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        <Button variant="outline" className="w-full glass-hover">
                          <Image className="w-4 h-4 mr-2" />
                          Upload Logo
                        </Button>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-6">
                  {/* Size Setting */}
                  <div className="space-y-4">
                    <Label className="text-cyan-400">QR Code Size: {size[0]}px</Label>
                    <Slider
                      value={size}
                      onValueChange={setSize}
                      max={1024}
                      min={128}
                      step={32}
                      className="w-full"
                    />
                  </div>

                  {/* Error Correction */}
                  <div className="space-y-2">
                    <Label className="text-cyan-400">Error Correction Level</Label>
                    <Select value={errorCorrection} onValueChange={setErrorCorrection}>
                      <SelectTrigger className="glass-hover">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-glass-border">
                        <SelectItem value="L">Low (7%)</SelectItem>
                        <SelectItem value="M">Medium (15%)</SelectItem>
                        <SelectItem value="Q">Quartile (25%)</SelectItem>
                        <SelectItem value="H">High (30%)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Higher levels allow more damage but create larger QR codes
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          {/* QR Code Preview */}
          <Card className="glass-card border-2 border-purple-400/20">
            <CardHeader>
              <CardTitle className="text-gradient flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-400" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-white rounded-lg flex items-center justify-center p-8 mb-4">
                {isGenerated ? (
                  <div className="text-center">
                    <QrCode className="w-32 h-32 text-black mx-auto mb-2" style={{color: currentColorPreset.fg}} />
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <Check className="w-3 h-3 mr-1" />
                      Generated
                    </Badge>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <QrCode className="w-32 h-32 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">Generate to see preview</p>
                  </div>
                )}
              </div>

              {isGenerated && (
                <div className="space-y-2">
                  <Button className="w-full glass-hover glow-cyan">
                    <Download className="w-4 h-4 mr-2" />
                    Download PNG
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="glass-hover">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button variant="outline" size="sm" className="glass-hover">
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="glass-card border-2 border-emerald-400/20">
            <CardHeader>
              <CardTitle className="text-gradient">Quick Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Type:</span>
                <Badge variant="outline" className="glass-card">
                  {currentType.name}
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Size:</span>
                <span>{size[0]}×{size[0]}px</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Error Correction:</span>
                <span>{errorCorrection} Level</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Logo:</span>
                <span>{logoEnabled ? "Enabled" : "Disabled"}</span>
              </div>
            </CardContent>
          </Card>

          {/* Save Options */}
          {isGenerated && (
            <Card className="glass-card border-2 border-yellow-400/20">
              <CardHeader>
                <CardTitle className="text-gradient">Save Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full glass-hover">
                  <Save className="w-4 h-4 mr-2" />
                  Save to Library
                </Button>
                <div className="text-xs text-muted-foreground text-center">
                  Save this QR code to your library for future reference and analytics
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}