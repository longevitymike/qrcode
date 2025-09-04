import { useState } from 'react';
import { Button } from './ui/button';
import { QRCodeFilters } from './QRCodeFilters';
import { QRCodeTable } from './QRCodeTable';
import { QRCode } from '../types';
import { mockQRCodes } from '../constants/mockData';

interface QRCodesListProps {
  onCodeSelect?: (code: QRCode) => void;
  onCreateNew?: () => void;
}

export function QRCodesList({ onCodeSelect, onCreateNew }: QRCodesListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredCodes = mockQRCodes.filter(code => {
    const matchesSearch = code.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         code.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || code.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredCodes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCodes = filteredCodes.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-yp-text-primary">QR Codes</h1>
          <p className="text-yp-text-secondary mt-1">Manage and track your QR code campaigns.</p>
        </div>
        <Button 
          onClick={onCreateNew}
          className="bg-yp-accent text-yp-bg hover:bg-yp-accent/90"
        >
          Create QR Code
        </Button>
      </div>

      <QRCodeFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      <QRCodeTable
        codes={paginatedCodes}
        onCodeSelect={onCodeSelect}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        startIndex={startIndex}
        itemsPerPage={itemsPerPage}
      />
    </div>
  );
}