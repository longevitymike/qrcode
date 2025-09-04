import { NextRequest, NextResponse } from 'next/server';
import { CreateQRCodeSchema, UpdateQRCodeSchema } from '@yp/shared';

// Mock data store (replace with database in production)
const qrCodes = new Map();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');
  const search = searchParams.get('search') || '';
  
  // Convert map to array and apply filters
  let codes = Array.from(qrCodes.values());
  
  if (search) {
    codes = codes.filter(code => 
      code.slug.includes(search) || 
      code.productName?.includes(search) ||
      code.sku?.includes(search)
    );
  }
  
  // Pagination
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedCodes = codes.slice(start, end);
  
  return NextResponse.json({
    data: paginatedCodes,
    meta: {
      total: codes.length,
      page,
      limit,
      totalPages: Math.ceil(codes.length / limit),
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = CreateQRCodeSchema.parse(body);
    
    // Generate unique ID
    const id = crypto.randomUUID();
    const now = new Date();
    
    const qrCode = {
      ...validated,
      id,
      createdAt: now,
      updatedAt: now,
      scanCount: 0,
    };
    
    // Store in memory (replace with database)
    qrCodes.set(id, qrCode);
    
    return NextResponse.json({
      success: true,
      data: qrCode,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Validation failed',
      },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }
    
    const existing = qrCodes.get(id);
    if (!existing) {
      return NextResponse.json(
        { error: 'QR code not found' },
        { status: 404 }
      );
    }
    
    const body = await request.json();
    const validated = UpdateQRCodeSchema.parse(body);
    
    const updated = {
      ...existing,
      ...validated,
      updatedAt: new Date(),
    };
    
    qrCodes.set(id, updated);
    
    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Validation failed',
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json(
      { error: 'ID is required' },
      { status: 400 }
    );
  }
  
  const existing = qrCodes.get(id);
  if (!existing) {
    return NextResponse.json(
      { error: 'QR code not found' },
      { status: 404 }
    );
  }
  
  qrCodes.delete(id);
  
  return NextResponse.json({
    success: true,
    message: 'QR code deleted successfully',
  });
}