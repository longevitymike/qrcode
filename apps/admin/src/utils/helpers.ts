import { QRCode } from '../types';

export const getStatusBadgeStyles = (status: QRCode['status']) => {
  const styles = {
    active: 'bg-green-500/10 text-green-400 border-green-500/20',
    disabled: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    archived: 'bg-gray-500/10 text-gray-400 border-gray-500/20'
  };
  return styles[status];
};

export const generateSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
};

export const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  // You could add a toast notification here
};

export const validateQRCodeForm = (formData: { name: string; destination: string }) => {
  const errors: Record<string, string> = {};

  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!formData.destination.trim()) {
    errors.destination = 'Destination URL is required';
  } else if (!formData.destination.startsWith('https://')) {
    errors.destination = 'URL must start with https://';
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
};