import { useState } from 'react';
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
import { Upload } from 'lucide-react';
import { QRCodeFormData } from '../types';
import { shapePresets } from '../constants/shapes';
import { validateQRCodeForm, generateSlug } from '../utils/helpers';

interface CreateQRCodeDrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  onSave?: (data: QRCodeFormData) => void;
  editMode?: boolean;
  initialData?: Partial<QRCodeFormData>;
}

export function CreateQRCodeDrawer({ 
  open, 
  onOpenChange, 
  trigger, 
  onSave, 
  editMode = false,
  initialData 
}: CreateQRCodeDrawerProps) {
  const [formData, setFormData] = useState<QRCodeFormData>({
    name: initialData?.name || '',
    destination: initialData?.destination || '',
    shape: initialData?.shape || 'classic',
    logoEnabled: initialData?.logoEnabled || false,
    logoSize: initialData?.logoSize || 10,
    ...initialData
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const { errors, isValid } = validateQRCodeForm(formData);
    setErrors(errors);
    
    if (isValid) {
      onSave?.(formData);
      onOpenChange?.(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <SheetContent 
        side="right" 
        className="w-full sm:max-w-lg bg-yp-bg border-yp-border overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="text-yp-text-primary">
            {editMode ? 'Edit QR Code' : 'Create New QR Code'}
          </SheetTitle>
          <SheetDescription className="text-yp-text-secondary">
            {editMode 
              ? 'Update your QR code settings and preview changes.' 
              : 'Configure your QR code settings and see a live preview.'
            }
          </SheetDescription>
        </SheetHeader>

        <div className="grid gap-6 py-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-yp-text-primary">Basic Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="name" className="text-yp-text-primary">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Product Launch Campaign"
                className={`bg-yp-surface border-yp-border text-yp-text-primary ${
                  errors.name ? 'border-red-500' : ''
                }`}
              />
              {errors.name && (
                <p className="text-xs text-red-400">{errors.name}</p>
              )}
              {formData.name && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-yp-text-secondary">Slug:</span>
                  <Badge variant="outline" className="text-xs border-yp-border text-yp-accent">
                    {generateSlug(formData.name)}
                  </Badge>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="destination" className="text-yp-text-primary">Destination URL</Label>
              <Input
                id="destination"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="https://example.com/your-page"
                className={`bg-yp-surface border-yp-border text-yp-text-primary ${
                  errors.destination ? 'border-red-500' : ''
                }`}
              />
              {errors.destination && (
                <p className="text-xs text-red-400">{errors.destination}</p>
              )}
              <p className="text-xs text-yp-text-secondary">Only HTTPS URLs are allowed</p>
            </div>
          </div>

          {/* Design Options */}
          <div className="space-y-4">
            <h3 className="font-medium text-yp-text-primary">Design</h3>
            
            <div className="space-y-2">
              <Label className="text-yp-text-primary">Shape Preset</Label>
              <div className="grid grid-cols-1 gap-2">
                {shapePresets.map((preset) => (
                  <div
                    key={preset.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      formData.shape === preset.id
                        ? 'border-yp-accent bg-yp-accent/10'
                        : 'border-yp-border bg-yp-surface hover:border-yp-accent/50'
                    }`}
                    onClick={() => setFormData({ ...formData, shape: preset.id as any })}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-yp-text-primary">{preset.name}</div>
                        <div className="text-xs text-yp-text-secondary">{preset.description}</div>
                      </div>
                      <div className="w-8 h-8 border border-yp-border rounded flex items-center justify-center">
                        {/* Shape preview icon could go here */}
                        <div className="w-3 h-3 bg-yp-accent rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="logo-toggle" className="text-yp-text-primary">Logo</Label>
                <Switch
                  id="logo-toggle"
                  checked={formData.logoEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, logoEnabled: checked })}
                />
              </div>

              {formData.logoEnabled && (
                <div className="space-y-4">
                  <Button 
                    variant="outline" 
                    className="w-full border-yp-border"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Logo
                  </Button>

                  <div className="space-y-2">
                    <Label className="text-yp-text-primary">Logo Size: {formData.logoSize}%</Label>
                    <Slider
                      value={[formData.logoSize]}
                      onValueChange={(value) => setFormData({ ...formData, logoSize: value[0] })}
                      max={20}
                      min={5}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-yp-text-secondary">
                      <span>5%</span>
                      <span>20%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Live Preview */}
          <div className="space-y-4">
            <h3 className="font-medium text-yp-text-primary">Preview</h3>
            <Card className="bg-yp-surface border-yp-border">
              <CardContent className="p-6">
                <div className="bg-white p-6 rounded-lg border-2 border-yp-accent/20 hover:border-yp-accent transition-colors">
                  <div className="w-32 h-32 mx-auto bg-black rounded-lg flex items-center justify-center relative">
                    {/* This would be replaced with actual QR code generation */}
                    <div className="text-white text-xs text-center">
                      QR CODE<br/>PREVIEW
                      {formData.logoEnabled && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-4 h-4 bg-yp-accent rounded-sm"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <p className="text-sm text-yp-text-secondary">
                    Shape: {shapePresets.find(p => p.id === formData.shape)?.name}
                  </p>
                  {formData.logoEnabled && (
                    <p className="text-xs text-yp-text-secondary">
                      Logo size: {formData.logoSize}%
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-yp-border">
            <Button
              onClick={handleSave}
              className="flex-1 bg-yp-accent text-yp-bg hover:bg-yp-accent/90"
            >
              {editMode ? 'Update QR Code' : 'Create QR Code'}
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenChange?.(false)}
              className="border-yp-border"
            >
              Cancel
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}