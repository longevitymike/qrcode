import { NextRequest, NextResponse } from 'next/server';
// Temporarily disabled QR generation due to Sharp platform issues
// import { generateQRCode, generateQRCodeDataURL } from '@yp/qrgen';
import { CreateQRCodeSchema, type QRGenerationOptions } from '@yp/shared';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    const validatedData = CreateQRCodeSchema.parse(body);
    
    // Generate QR code URL
    const qrUrl = `${process.env.NEXT_PUBLIC_QR_BASE_URL || 'https://qr.yp.com'}/${validatedData.slug}`;
    
    // QR generation options
    const options: QRGenerationOptions = {
      size: body.size || 500,
      margin: body.margin || 10,
      color: body.color || {
        dark: '#000000',
        light: '#FFFFFF',
      },
      imageFormat: body.format || 'svg',
      dpi: body.dpi,
    };
    
    // Temporary mock QR generation (Sharp platform issues)
    const result = {
      data: `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f0f0"/><text x="100" y="100" text-anchor="middle" font-family="Arial" font-size="12">QR Code Preview</text><text x="100" y="120" text-anchor="middle" font-family="Arial" font-size="10">${qrUrl}</text></svg>`,
      format: options.imageFormat,
      mimeType: options.imageFormat === 'svg' ? 'image/svg+xml' : 'image/png'
    };

    // Mock data URL for preview
    const dataUrl = `data:image/svg+xml;base64,${Buffer.from(result.data).toString('base64')}`;
    
    return NextResponse.json({
      success: true,
      data: {
        qrCode: validatedData,
        preview: dataUrl,
        downloadData: result.data,
        format: result.format,
        mimeType: result.mimeType,
      },
    });
  } catch (error) {
    console.error('QR Generation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate QR code',
      },
      { status: 400 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  const format = searchParams.get('format') || 'svg';
  
  if (!slug) {
    return NextResponse.json(
      { error: 'Slug is required' },
      { status: 400 }
    );
  }
  
  try {
    const qrUrl = `${process.env.NEXT_PUBLIC_QR_BASE_URL || 'https://qr.yp.com'}/${slug}`;
    
    // Temporary mock QR generation (Sharp platform issues)
    const result = {
      data: `<svg width="500" height="500" xmlns="http://www.w3.org/2000/svg"><rect width="500" height="500" fill="#ffffff"/><text x="250" y="250" text-anchor="middle" font-family="Arial" font-size="20">QR Code</text><text x="250" y="280" text-anchor="middle" font-family="Arial" font-size="14">${slug}</text></svg>`,
      format: format,
      mimeType: format === 'svg' ? 'image/svg+xml' : 'image/png'
    };
    
    const headers: HeadersInit = {
      'Content-Type': result.mimeType,
      'Cache-Control': 'public, max-age=3600',
    };
    
    if (format === 'svg') {
      return new NextResponse(result.data as string, { headers });
    } else {
      // For mock PNG, return the SVG as a data URL
      const svgBuffer = Buffer.from(result.data as string);
      return new NextResponse(new Uint8Array(svgBuffer), { headers });
    }
  } catch (error) {
    console.error('QR Generation error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to generate QR code',
      },
      { status: 500 }
    );
  }
}