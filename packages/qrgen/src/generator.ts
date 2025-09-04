import QRCode from 'qrcode';
import sharp from 'sharp';
import type { QRGenerationOptions, QRErrorCorrectionLevel, QRStylePreset } from '@yp/shared';

export interface QRGeneratorConfig {
  data: string;
  options?: QRGenerationOptions;
  style?: QRStylePreset;
  errorCorrectionLevel?: QRErrorCorrectionLevel;
  logo?: Buffer | string;
}

export class QRGenerator {
  private static readonly DEFAULT_OPTIONS: QRGenerationOptions = {
    size: 500,
    margin: 10,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
    imageFormat: 'svg',
  };

  private static getQRCodeOptions(config: QRGeneratorConfig): any {
    const options = { ...this.DEFAULT_OPTIONS, ...config.options };

    const baseOptions = {
      errorCorrectionLevel: config.errorCorrectionLevel || 'H',
      width: options.size,
      margin: options.margin / 10, // QRCode library uses different scale
      color: {
        dark: options.color.dark,
        light: options.color.light,
      },
    };

    // Only add type for non-SVG formats
    if (options.imageFormat !== 'svg') {
      return {
        ...baseOptions,
        type: 'image/png' as const,
      };
    }

    return baseOptions;
  }

  static async generateSVG(config: QRGeneratorConfig): Promise<string> {
    try {
      const qrOptions = this.getQRCodeOptions(config);
      const svg = await new Promise<string>((resolve, reject) => {
        QRCode.toString(config.data, {
          ...qrOptions,
          type: 'svg',
        }, (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });

      return this.applyStyle(svg, config.style || 'classic');
    } catch (error) {
      console.error('SVG generation error:', error);
      throw new Error('Failed to generate SVG QR code');
    }
  }

    static async generatePNG(config: QRGeneratorConfig): Promise<Buffer> {
    try {
      const qrOptions = this.getQRCodeOptions(config);
      const buffer = await new Promise<Buffer>((resolve, reject) => {
        QRCode.toBuffer(config.data, {
          ...qrOptions,
          type: 'image/png',
        }, (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });

      let image = sharp(buffer);

    // Apply style transformations
    if (config.style === 'rounded') {
      image = await this.applyRoundedCorners(image);
    } else if (config.style === 'dots') {
      image = await this.applyDotsStyle(image);
    }

    // Add logo if provided
    if (config.logo) {
      image = await this.addLogo(image, config.logo, config.options?.size || 500);
    }

    // Apply DPI if specified
    if (config.options?.dpi) {
      const dpi = parseInt(config.options.dpi);
      image = image.withMetadata({ density: dpi });
    }

    return image.toBuffer();
    } catch (error) {
      console.error('PNG generation error:', error);
      throw new Error('Failed to generate PNG QR code');
    }
  }

  private static applyStyle(svg: string, style: QRStylePreset): string {
    switch (style) {
      case 'rounded':
        // Add rounded corners to SVG rects
        return svg.replace(/rect/g, 'rect rx="2" ry="2"');
      case 'dots':
        // Replace rectangles with circles
        return svg.replace(
          /<rect([^>]*?)width="([^"]*?)"([^>]*?)height="([^"]*?)"([^>]*?)\/>/g,
          (match, p1, width, p3, height, p5) => {
            const size = Math.min(parseFloat(width), parseFloat(height));
            const radius = size / 2;
            return `<circle${p1}r="${radius}"${p3}${p5}/>`;
          }
        );
      case 'classic':
      default:
        return svg;
    }
  }

  private static async applyRoundedCorners(image: sharp.Sharp): Promise<sharp.Sharp> {
    const { width, height } = await image.metadata();
    const roundedCornerRadius = Math.round((width || 500) * 0.05);
    
    const mask = Buffer.from(
      `<svg width="${width}" height="${height}">
        <rect x="0" y="0" width="${width}" height="${height}" 
              rx="${roundedCornerRadius}" ry="${roundedCornerRadius}" 
              fill="white"/>
      </svg>`
    );
    
    return image.composite([{
      input: mask,
      blend: 'dest-in',
    }]);
  }

  private static async applyDotsStyle(image: sharp.Sharp): Promise<sharp.Sharp> {
    // This would require more complex image processing
    // For now, return the original image
    return image;
  }

  private static async addLogo(
    image: sharp.Sharp,
    logo: Buffer | string,
    qrSize: number
  ): Promise<sharp.Sharp> {
    const logoBuffer = typeof logo === 'string' 
      ? Buffer.from(logo, 'base64')
      : logo;
    
    const logoSize = Math.round(qrSize * 0.15); // 15% of QR code size
    const logoImage = await sharp(logoBuffer)
      .resize(logoSize, logoSize, { fit: 'contain' })
      .toBuffer();
    
    const position = Math.round((qrSize - logoSize) / 2);
    
    // Add white background behind logo for better contrast
    const whiteBackground = await sharp({
      create: {
        width: logoSize + 10,
        height: logoSize + 10,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      },
    }).toBuffer();
    
    return image.composite([
      {
        input: whiteBackground,
        top: position - 5,
        left: position - 5,
      },
      {
        input: logoImage,
        top: position,
        left: position,
      },
    ]);
  }

  static async generateDataURL(config: QRGeneratorConfig): Promise<string> {
    try {
      const qrOptions = this.getQRCodeOptions(config);
      return await new Promise<string>((resolve, reject) => {
        QRCode.toDataURL(config.data, qrOptions, (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });
    } catch (error) {
      console.error('DataURL generation error:', error);
      throw new Error('Failed to generate data URL');
    }
  }

  static async generateBase64(config: QRGeneratorConfig): Promise<string> {
    if (config.options?.imageFormat === 'svg') {
      const svg = await this.generateSVG(config);
      return Buffer.from(svg).toString('base64');
    } else {
      const png = await this.generatePNG(config);
      return png.toString('base64');
    }
  }
}