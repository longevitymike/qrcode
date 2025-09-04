"use client";

import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ArrowLeft,
  QrCode,
  Link as LinkIcon,
  Package,
  Tag,
  FileText,
  Sparkles,
  Loader2,
  Upload,
  Image,
  Maximize2,
  Download
} from "lucide-react";
import { toast } from "sonner";
import { QRCodeModal } from "@/components/qr-code-modal";

export default function CreateQRPage() {
  const router = useRouter();
  const createQrCode = useMutation(api.qrCodes.create);
  
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [createdQR, setCreatedQR] = useState<{slug: string; targetUrl: string; productName?: string} | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [useDefaultLogo, setUseDefaultLogo] = useState(false);
  const defaultLogoPath = "/yp-logo.png"; // We'll add this to public folder
  
  const [formData, setFormData] = useState({
    targetUrl: "",
    slug: "",
    productName: "",
    productDescription: "",
    sku: "",
    category: "",
    tags: "",
    isActive: true,
    style: "classic" as const,
    errorCorrectionLevel: "M" as const,
    logoEnabled: false,
    logoUrl: "",
    expiresInDays: ""
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Logo file size must be less than 5MB");
        return;
      }
      
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
        setUseDefaultLogo(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUseDefaultLogo = () => {
    setUseDefaultLogo(true);
    setLogoFile(null);
    setLogoPreview(defaultLogoPath);
    setFormData({...formData, logoEnabled: true, logoUrl: defaultLogoPath});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.targetUrl || !formData.slug) {
      toast.error("Please fill in required fields");
      return;
    }

    setIsLoading(true);
    
    try {
      // If logo is enabled, determine the logo URL
      let logoUrl = "";
      if (formData.logoEnabled) {
        if (useDefaultLogo) {
          logoUrl = defaultLogoPath;
        } else if (logoPreview) {
          logoUrl = logoPreview; // Base64 data URL for now
        }
      }

      await createQrCode({
        targetUrl: formData.targetUrl,
        slug: formData.slug,
        productName: formData.productName || undefined,
        productDescription: formData.productDescription || undefined,
        sku: formData.sku || undefined,
        category: formData.category || undefined,
        tags: formData.tags ? formData.tags.split(",").map(t => t.trim()) : [],
        isActive: formData.isActive,
        style: formData.style,
        errorCorrectionLevel: formData.errorCorrectionLevel,
        logoEnabled: formData.logoEnabled,
        logoSize: 30,
        logoUrl: logoUrl || undefined,
        expiresAt: formData.expiresInDays 
          ? Date.now() + parseInt(formData.expiresInDays) * 24 * 60 * 60 * 1000
          : undefined,
      });
      
      // Show the modal with the created QR code
      setCreatedQR({
        slug: formData.slug,
        targetUrl: formData.targetUrl,
        productName: formData.productName
      });
      setShowModal(true);
      toast.success("QR Code created successfully!");
    } catch (error) {
      console.error("Failed to create QR code:", error);
      toast.error("Failed to create QR code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-cyan-900">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-black/90 via-gray-900/90 to-cyan-900/50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(0,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(0,229,255,0.08),transparent_50%)]" />
      </div>

      <div className="relative z-10 p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard">
            <Button 
              variant="ghost" 
              className="mb-4 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          
          <h1 className="text-4xl font-bold text-white mb-2">
            Create New QR Code
          </h1>
          <p className="text-cyan-400/80">
            Generate a dynamic QR code for your product or URL
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6">
            {/* Basic Information */}
            <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2">
                  <LinkIcon className="h-5 w-5 text-cyan-400" />
                  Basic Information
                </CardTitle>
                <CardDescription className="text-cyan-400/60">
                  Required fields for your QR code
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="targetUrl" className="text-cyan-100">
                    Target URL *
                  </Label>
                  <Input
                    id="targetUrl"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.targetUrl}
                    onChange={(e) => setFormData({...formData, targetUrl: e.target.value})}
                    className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="slug" className="text-cyan-100">
                    QR Code Slug *
                  </Label>
                  <Input
                    id="slug"
                    placeholder="my-product-code"
                    value={formData.slug}
                    onChange={(e) => setFormData({...formData, slug: e.target.value})}
                    className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                    required
                  />
                  <p className="text-xs text-cyan-400/50">
                    This will be your QR code's unique identifier
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Product Information */}
            <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2">
                  <Package className="h-5 w-5 text-cyan-400" />
                  Product Information
                </CardTitle>
                <CardDescription className="text-cyan-400/60">
                  Optional product details for tracking
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="productName" className="text-cyan-100">
                    Product Name
                  </Label>
                  <Input
                    id="productName"
                    placeholder="Premium Widget"
                    value={formData.productName}
                    onChange={(e) => setFormData({...formData, productName: e.target.value})}
                    className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="productDescription" className="text-cyan-100">
                    Product Description
                  </Label>
                  <Textarea
                    id="productDescription"
                    placeholder="Describe your product..."
                    value={formData.productDescription}
                    onChange={(e) => setFormData({...formData, productDescription: e.target.value})}
                    className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400 min-h-[100px]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="sku" className="text-cyan-100">
                      SKU
                    </Label>
                    <Input
                      id="sku"
                      placeholder="SKU-12345"
                      value={formData.sku}
                      onChange={(e) => setFormData({...formData, sku: e.target.value})}
                      className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="category" className="text-cyan-100">
                      Category
                    </Label>
                    <Input
                      id="category"
                      placeholder="Electronics"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="tags" className="text-cyan-100">
                    Tags
                  </Label>
                  <Input
                    id="tags"
                    placeholder="promo, summer-sale, featured (comma separated)"
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                  />
                </div>
              </CardContent>
            </Card>

            {/* QR Code Settings */}
            <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-cyan-400" />
                  QR Code Settings
                </CardTitle>
                <CardDescription className="text-cyan-400/60">
                  Customize the appearance and behavior
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="style" className="text-cyan-100">
                      QR Code Style
                    </Label>
                    <Select
                      value={formData.style}
                      onValueChange={(value: any) => setFormData({...formData, style: value})}
                    >
                      <SelectTrigger className="bg-black/30 border-cyan-500/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-cyan-500/30">
                        <SelectItem value="classic" className="text-white hover:bg-cyan-500/20">Classic</SelectItem>
                        <SelectItem value="rounded" className="text-white hover:bg-cyan-500/20">Rounded</SelectItem>
                        <SelectItem value="dots" className="text-white hover:bg-cyan-500/20">Dots</SelectItem>
                        <SelectItem value="custom" className="text-white hover:bg-cyan-500/20">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="errorCorrection" className="text-cyan-100">
                      Error Correction
                    </Label>
                    <Select
                      value={formData.errorCorrectionLevel}
                      onValueChange={(value: any) => setFormData({...formData, errorCorrectionLevel: value})}
                    >
                      <SelectTrigger className="bg-black/30 border-cyan-500/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-cyan-500/30">
                        <SelectItem value="L" className="text-white hover:bg-cyan-500/20">Low (7%)</SelectItem>
                        <SelectItem value="M" className="text-white hover:bg-cyan-500/20">Medium (15%)</SelectItem>
                        <SelectItem value="Q" className="text-white hover:bg-cyan-500/20">Quartile (25%)</SelectItem>
                        <SelectItem value="H" className="text-white hover:bg-cyan-500/20">High (30%)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="logoEnabled" className="text-cyan-100">
                        Include Logo
                      </Label>
                      <p className="text-xs text-cyan-400/50">
                        Add your brand logo to the QR code center
                      </p>
                    </div>
                    <Switch
                      id="logoEnabled"
                      checked={formData.logoEnabled}
                      onCheckedChange={(checked) => {
                        setFormData({...formData, logoEnabled: checked});
                        if (!checked) {
                          setLogoFile(null);
                          setLogoPreview("");
                          setUseDefaultLogo(false);
                        }
                      }}
                      className="data-[state=checked]:bg-cyan-500"
                    />
                  </div>

                  {formData.logoEnabled && (
                    <div className="space-y-4 pl-4 border-l-2 border-cyan-500/20">
                      <div className="flex gap-4">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                          onClick={() => document.getElementById('logo-upload')?.click()}
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Logo
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                          onClick={handleUseDefaultLogo}
                        >
                          <Image className="h-4 w-4 mr-2" />
                          Use YP Logo
                        </Button>
                      </div>

                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/png,image/jpeg,image/svg+xml"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />

                      {logoPreview && (
                        <div className="flex items-center justify-center p-4 bg-white/5 rounded-lg border border-cyan-500/20">
                          <div className="text-center">
                            <p className="text-xs text-cyan-400/60 mb-2">Logo Preview</p>
                            <img 
                              src={logoPreview} 
                              alt="Logo preview" 
                              className="max-w-[100px] max-h-[100px] object-contain"
                            />
                            {useDefaultLogo && (
                              <p className="text-xs text-cyan-400 mt-2">Using default YP logo</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="isActive" className="text-cyan-100">
                      Active
                    </Label>
                    <p className="text-xs text-cyan-400/50">
                      QR code will be immediately scannable
                    </p>
                  </div>
                  <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({...formData, isActive: checked})}
                    className="data-[state=checked]:bg-cyan-500"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="expiresInDays" className="text-cyan-100">
                    Expires In (Days)
                  </Label>
                  <Input
                    id="expiresInDays"
                    type="number"
                    placeholder="Leave empty for no expiration"
                    value={formData.expiresInDays}
                    onChange={(e) => setFormData({...formData, expiresInDays: e.target.value})}
                    className="bg-black/30 border-cyan-500/30 text-white placeholder:text-cyan-400/30 focus:border-cyan-400"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Submit Buttons */}
            <div className="flex gap-4 justify-end">
              <Link href="/dashboard">
                <Button 
                  type="button"
                  variant="outline" 
                  className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                >
                  Cancel
                </Button>
              </Link>
              
              <Button 
                type="submit"
                disabled={isLoading}
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-semibold px-8 shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <QrCode className="h-4 w-4 mr-2" />
                    Create QR Code
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Live QR Preview - Right Side */}
          {formData.slug && (
            <div className="space-y-4">
              <Card className="border-cyan-500/20 bg-black/40 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <QrCode className="h-5 w-5 text-cyan-400" />
                      QR Preview
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        if (formData.slug && formData.targetUrl) {
                          setCreatedQR({
                            slug: formData.slug,
                            targetUrl: formData.targetUrl,
                            productName: formData.productName
                          });
                          setShowModal(true);
                        }
                      }}
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white p-4 rounded-lg">
                    <QRCodePreview slug={formData.slug} />
                  </div>
                  <p className="text-xs text-cyan-400/60 mt-2 text-center">
                    {window.location.origin}/qr/{formData.slug}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </form>
      </div>

      {/* QR Code Modal */}
      {createdQR && (
        <QRCodeModal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            // Optionally redirect to dashboard after closing
            if (createdQR) {
              router.push("/dashboard");
            }
          }}
          slug={createdQR.slug}
          targetUrl={createdQR.targetUrl}
          productName={createdQR.productName}
          logoUrl={logoPreview}
        />
      )}
    </div>
  );
}

// QR Code Preview Component
function QRCodePreview({ slug }: { slug: string }) {
  const [qrCode, setQrCode] = useState<string>("");
  
  useEffect(() => {
    if (slug) {
      import("qrcode").then((QRCode) => {
        const url = `${window.location.origin}/qr/${slug}`;
        QRCode.default.toDataURL(url, {
          width: 256,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF',
          }
        }).then(setQrCode);
      });
    }
  }, [slug]);

  if (!qrCode) return <div className="h-64 flex items-center justify-center text-gray-400">Enter a slug to preview</div>;
  
  return <img src={qrCode} alt="QR Code Preview" className="w-full" />;
}