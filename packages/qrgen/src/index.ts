export * from './generator';

import { QRGenerator, type QRGeneratorConfig } from './generator';
import type { QRCode, QRGenerationOptions } from '@yp/shared';

export interface GenerateQRCodeParams {
  url: string;
  code: Partial<QRCode>;
  options?: QRGenerationOptions;
  logo?: Buffer | string;
}

export async function generateQRCode(params: GenerateQRCodeParams) {
  const config: QRGeneratorConfig = {
    data: params.url,
    options: params.options,
    style: params.code.style || 'classic',
    errorCorrectionLevel: params.code.errorCorrectionLevel || 'H',
    logo: params.logo,
  };

  const format = params.options?.imageFormat || 'svg';
  
  if (format === 'svg') {
    const svg = await QRGenerator.generateSVG(config);
    return {
      data: svg,
      mimeType: 'image/svg+xml',
      format: 'svg' as const,
    };
  } else {
    const buffer = await QRGenerator.generatePNG(config);
    return {
      data: buffer,
      mimeType: 'image/png',
      format: 'png' as const,
    };
  }
}

export async function generateQRCodeDataURL(params: GenerateQRCodeParams): Promise<string> {
  const config: QRGeneratorConfig = {
    data: params.url,
    options: params.options,
    style: params.code.style || 'classic',
    errorCorrectionLevel: params.code.errorCorrectionLevel || 'H',
    logo: params.logo,
  };

  return QRGenerator.generateDataURL(config);
}

export async function generateQRCodeBase64(params: GenerateQRCodeParams): Promise<string> {
  const config: QRGeneratorConfig = {
    data: params.url,
    options: params.options,
    style: params.code.style || 'classic',
    errorCorrectionLevel: params.code.errorCorrectionLevel || 'H',
    logo: params.logo,
  };

  return QRGenerator.generateBase64(config);
}

export { QRGenerator };