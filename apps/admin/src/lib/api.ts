import type { QRCode, CreateQRCode, UpdateQRCode, QRGenerationOptions } from '@yp/shared';

const API_BASE = '/api';

export interface GenerateQRResponse {
  success: boolean;
  data?: {
    qrCode: QRCode;
    preview: string;
    downloadData: string | Buffer;
    format: 'svg' | 'png';
    mimeType: string;
  };
  error?: string;
}

export interface ListQRCodesResponse {
  data: QRCode[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const qrApi = {
  // Generate QR code with preview
  async generate(data: CreateQRCode & { options?: QRGenerationOptions; logo?: string }) {
    const response = await fetch(`${API_BASE}/qr/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json() as Promise<GenerateQRResponse>;
  },

  // Get QR code image
  getImageUrl(slug: string, format: 'svg' | 'png' = 'svg') {
    return `${API_BASE}/qr/generate?slug=${slug}&format=${format}`;
  },

  // List all QR codes
  async list(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', params.page.toString());
    if (params?.limit) queryParams.set('limit', params.limit.toString());
    if (params?.search) queryParams.set('search', params.search);

    const response = await fetch(`${API_BASE}/qr?${queryParams}`);
    return response.json() as Promise<ListQRCodesResponse>;
  },

  // Get single QR code
  async get(id: string) {
    const response = await fetch(`${API_BASE}/qr/${id}`);
    return response.json() as Promise<{ data: QRCode }>;
  },

  // Create new QR code
  async create(data: CreateQRCode) {
    const response = await fetch(`${API_BASE}/qr`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json() as Promise<{ success: boolean; data?: QRCode; error?: string }>;
  },

  // Update QR code
  async update(id: string, data: UpdateQRCode) {
    const response = await fetch(`${API_BASE}/qr?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json() as Promise<{ success: boolean; data?: QRCode; error?: string }>;
  },

  // Delete QR code
  async delete(id: string) {
    const response = await fetch(`${API_BASE}/qr?id=${id}`, {
      method: 'DELETE',
    });
    return response.json() as Promise<{ success: boolean; message?: string; error?: string }>;
  },

  // Get analytics for QR code
  async getAnalytics(id: string, params?: { startDate?: Date; endDate?: Date }) {
    const queryParams = new URLSearchParams();
    queryParams.set('id', id);
    if (params?.startDate) queryParams.set('startDate', params.startDate.toISOString());
    if (params?.endDate) queryParams.set('endDate', params.endDate.toISOString());

    const response = await fetch(`${API_BASE}/analytics?${queryParams}`);
    return response.json();
  },
};

// Export for download
export async function downloadQRCode(slug: string, format: 'svg' | 'png' = 'png', filename?: string) {
  const response = await fetch(qrApi.getImageUrl(slug, format));
  const blob = await response.blob();
  
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || `qr-${slug}.${format}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}