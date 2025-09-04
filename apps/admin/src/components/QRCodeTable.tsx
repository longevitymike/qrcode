import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Copy, Edit, Trash2, ExternalLink, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import { QRCode } from '../types';
import { getStatusBadgeStyles } from '../utils/helpers';

interface QRCodeTableProps {
  codes: QRCode[];
  onCodeSelect?: (code: QRCode) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  startIndex: number;
  itemsPerPage: number;
}

export function QRCodeTable({ 
  codes, 
  onCodeSelect, 
  currentPage, 
  totalPages, 
  onPageChange, 
  startIndex, 
  itemsPerPage 
}: QRCodeTableProps) {
  const getStatusBadge = (status: QRCode['status']) => (
    <Badge variant="outline" className={`border ${getStatusBadgeStyles(status)}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  return (
    <Card className="bg-yp-surface border-yp-border">
      <CardHeader>
        <CardTitle className="text-yp-text-primary">
          {codes.length} QR Code{codes.length !== 1 ? 's' : ''}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-yp-border hover:bg-yp-border/50">
              <TableHead className="text-yp-text-secondary">Name</TableHead>
              <TableHead className="text-yp-text-secondary">Slug</TableHead>
              <TableHead className="text-yp-text-secondary">Status</TableHead>
              <TableHead className="text-yp-text-secondary">Total Scans</TableHead>
              <TableHead className="text-yp-text-secondary">Last Scan</TableHead>
              <TableHead className="text-yp-text-secondary w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {codes.map((code) => (
              <TableRow 
                key={code.id} 
                className="border-yp-border hover:bg-yp-border/30 cursor-pointer"
                onClick={() => onCodeSelect?.(code)}
              >
                <TableCell>
                  <div>
                    <div className="font-medium text-yp-text-primary">{code.name}</div>
                    <div className="text-sm text-yp-text-secondary mt-1">
                      Created {new Date(code.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <code className="text-sm bg-yp-bg px-2 py-1 rounded border border-yp-border text-yp-accent">
                      {code.slug}
                    </code>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  {getStatusBadge(code.status)}
                </TableCell>
                <TableCell className="text-yp-text-primary font-medium">
                  {code.totalScans.toLocaleString()}
                </TableCell>
                <TableCell className="text-yp-text-secondary">
                  {code.lastScan}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="ghost" 
                        className="h-8 w-8 p-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Link
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-400">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-6 border-t border-yp-border">
            <div className="text-sm text-yp-text-secondary">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, codes.length)} of {codes.length} results
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="border-yp-border"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="border-yp-border"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}