'use client';

import { useState, useEffect } from 'react';
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Upload, Loader2, Download } from 'lucide-react';
import { qrApi, downloadQRCode } from '@/lib/api';
import type { CreateQRCode, QRStylePreset } from '@yp/shared';

interface CreateQRCodeEnhancedProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  onSave?: (data: any) => void;
  editMode?: boolean;
  initialData?: Partial<CreateQRCode>;
}

const stylePresets: { value: QRStylePreset; label: string }[] = [
  { value: 'classic', label: 'Classic' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'dots', label: 'Dots' },
];

export function CreateQRCodeEnhanced({ 
  open, 
  onOpenChange, 
  trigger, 
  onSave, 
  editMode = false,
  initialData 
}: CreateQRCodeEnhancedProps) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string>('');
  const [formData, setFormData] = useState<CreateQRCode>({
    slug: '',
    targetUrl: '',
    sku: '',
    productName: '',
    productDescription: '',
    category: '',
    tags: [],
    style: 'classic',
    errorCorrectionLevel: 'H',
    logoEnabled: false,
    logoSize: 10,
    createdBy: 'user', // TODO: Get from auth
    isActive: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .substring(0, 50);
  };

  const handleNameChange = (name: string) => {
    setFormData(prev => ({
      ...prev,
      productName: name,
      slug: generateSlug(name),
    }));
  };

  const handleGeneratePreview = async () => {
    if (!formData.targetUrl || !formData.slug) {
      setErrors({
        targetUrl: !formData.targetUrl ? 'URL is required' : '',
        slug: !formData.slug ? 'Slug is required' : '',
      });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const response = await qrApi.generate({
        ...formData,
        options: {
          size: 400,
          margin: 10,
          imageFormat: 'png',
          color: {
            dark: '#000000',
            light: '#FFFFFF',
          },
        },
      });

      if (response.success && response.data) {
        setPreview(response.data.preview);
      } else {
        setErrors({ general: response.error || 'Failed to generate preview' });
      }
    } catch (error) {
      console.error('Preview generation error:', error);
      setErrors({ general: 'Failed to generate preview' });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.targetUrl || !formData.slug) {
      setErrors({
        targetUrl: !formData.targetUrl ? 'URL is required' : '',
        slug: !formData.slug ? 'Slug is required' : '',
      });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const response = await qrApi.create(formData);
      
      if (response.success) {
        onSave?.(response.data);
        onOpenChange?.(false);
        // Reset form
        setFormData({
          slug: '',
          targetUrl: '',
          sku: '',
          productName: '',
          productDescription: '',
          category: '',
          tags: [],
          style: 'classic',
          errorCorrectionLevel: 'H',
          logoEnabled: false,
          logoSize: 10,
          createdBy: 'user',
          isActive: true,
        });
        setPreview('');
      } else {
        setErrors({ general: response.error || 'Failed to save QR code' });
      }
    } catch (error) {
      console.error('Save error:', error);
      setErrors({ general: 'Failed to save QR code' });
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (formData.slug) {
      downloadQRCode(formData.slug, 'png', `qr-${formData.slug}.png`);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <SheetContent 
        side="right" 
        className="w-full sm:max-w-lg bg-background border-border overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle>
            {editMode ? 'Edit QR Code' : 'Create New QR Code'}
          </SheetTitle>
          <SheetDescription>
            {editMode 
              ? 'Update your QR code settings and preview changes.' 
              : 'Configure your QR code settings and see a live preview.'
            }
          </SheetDescription>
        </SheetHeader>

        <div className="grid gap-6 py-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-medium">Basic Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.productName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g., Product Launch Campaign"
                className={errors.name ? 'border-red-500' : ''}
              />
              {formData.slug && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Slug:</span>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {formData.slug}
                  </Badge>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sku">SKU (Optional)</Label>
              <Input
                id="sku"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                placeholder="e.g., PROD-001"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="url">Destination URL *</Label>
              <Input
                id="url"
                type="url"
                value={formData.targetUrl}
                onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
                placeholder="https://example.com/product"
                className={errors.targetUrl ? 'border-red-500' : ''}
              />
              {errors.targetUrl && (
                <p className="text-xs text-red-500">{errors.targetUrl}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Input
                id="description"
                value={formData.productDescription}
                onChange={(e) => setFormData({ ...formData, productDescription: e.target.value })}
                placeholder="Brief description"
              />
            </div>
          </div>

          {/* Style Settings */}
          <div className="space-y-4">
            <h3 className="font-medium">Style Settings</h3>
            
            <div className="space-y-2">
              <Label>Shape Style</Label>
              <div className="grid grid-cols-3 gap-2">
                {stylePresets.map((preset) => (
                  <Button
                    key={preset.value}
                    variant={formData.style === preset.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFormData({ ...formData, style: preset.value })}
                    className="justify-center"
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="logo-enabled">Add Logo</Label>
              <Switch
                id="logo-enabled"
                checked={formData.logoEnabled}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, logoEnabled: checked })
                }
              />
            </div>

            {formData.logoEnabled && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="logo-size">Logo Size</Label>
                  <span className="text-sm text-muted-foreground">{formData.logoSize}%</span>
                </div>
                <Slider
                  id="logo-size"
                  value={[formData.logoSize]}
                  onValueChange={([value]) => 
                    setFormData({ ...formData, logoSize: value })
                  }
                  min={5}
                  max={20}
                  step={1}
                />
              </div>
            )}
          </div>

          {/* Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Preview</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGeneratePreview}
                disabled={loading || !formData.targetUrl || !formData.slug}
              >
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                Generate Preview
              </Button>
            </div>
            
            <Card className="bg-card">
              <CardContent className="flex items-center justify-center p-8">
                {preview ? (
                  <div className="space-y-4">
                    <img 
                      src={preview} 
                      alt="QR Code Preview" 
                      className="w-48 h-48 rounded-lg"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={handleDownload}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground">
                    <p className="text-sm">Preview will appear here</p>
                    <p className="text-xs mt-1">Click Generate Preview to see your QR code</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Error Messages */}
          {errors.general && (
            <div className="bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 p-3 rounded-md text-sm">
              {errors.general}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange?.(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {editMode ? 'Update' : 'Create'} QR Code
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}