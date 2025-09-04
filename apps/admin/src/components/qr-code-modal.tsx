"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X, Maximize2, Copy, Check } from "lucide-react";
import QRCode from "qrcode";
import { toast } from "sonner";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  slug: string;
  targetUrl: string;
  productName?: string;
  logoUrl?: string;
}

export function QRCodeModal({
  isOpen,
  onClose,
  slug,
  targetUrl,
  productName,
  logoUrl
}: QRCodeModalProps) {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const fullUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/qr/${slug}`;

  useEffect(() => {
    if (isOpen && slug) {
      generateQRCode();
    }
  }, [isOpen, slug]);

  const generateQRCode = async () => {
    try {
      const qrDataUrl = await QRCode.toDataURL(fullUrl, {
        width: 512,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'H',
      });
      setQrCodeDataUrl(qrDataUrl);
    } catch (err) {
      console.error('Error generating QR code:', err);
      toast.error("Failed to generate QR code");
    }
  };

  const handleDownload = (format: 'png' | 'jpg' = 'png') => {
    if (!qrCodeDataUrl) return;

    const link = document.createElement('a');
    link.href = qrCodeDataUrl;
    link.download = `qr-${slug}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`QR code downloaded as ${format.toUpperCase()}`);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      toast.success("URL copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy URL");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-black/95 backdrop-blur-xl border-cyan-500/20">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl text-white">
              Your QR Code is ready!
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-cyan-400 hover:text-cyan-300"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <DialogDescription className="text-cyan-400/60">
            Scan to test your QR Code
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* QR Code Display */}
          <div className="flex justify-center p-8 bg-white rounded-lg">
            {qrCodeDataUrl && (
              <img
                src={qrCodeDataUrl}
                alt={`QR Code for ${slug}`}
                className="w-80 h-80"
              />
            )}
          </div>

          {/* URL Display */}
          <div className="bg-black/40 rounded-lg p-4 border border-cyan-500/20">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-cyan-400/60 mb-1">QR Code URL</p>
                <p className="text-sm text-white font-mono break-all">{fullUrl}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyUrl}
                className="text-cyan-400 hover:text-cyan-300"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Product Info */}
          {productName && (
            <div className="bg-black/40 rounded-lg p-4 border border-cyan-500/20">
              <p className="text-xs text-cyan-400/60 mb-1">Product</p>
              <p className="text-sm text-white">{productName}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={() => handleDownload('png')}
              className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold"
            >
              <Download className="mr-2 h-4 w-4" />
              Download PNG
            </Button>
            <Button
              onClick={() => handleDownload('jpg')}
              variant="outline"
              className="flex-1 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
            >
              <Download className="mr-2 h-4 w-4" />
              Download JPG
            </Button>
          </div>

          {/* Additional Options */}
          <div className="flex items-center justify-center gap-4 text-sm">
            <button
              onClick={() => window.open(fullUrl, '_blank')}
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Test QR Code →
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}