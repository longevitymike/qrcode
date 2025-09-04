"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  QrCode, 
  Search, 
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Download,
  Copy,
  ExternalLink,
  Calendar,
  Activity,
  TrendingUp,
  Clock,
  Globe,
  Smartphone
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface QRCodeData {
  id: string;
  name: string;
  slug: string;
  status: 'active' | 'disabled' | 'archived';
  totalScans: number;
  lastScan: string;
  createdAt: string;
  destination: string;
  category: string;
}

const mockQRCodes: QRCodeData[] = [
  {
    id: "qr_001",
    name: "Winter Sale 2024",
    slug: "winter-sale-2024",
    status: "active",
    totalScans: 2847,
    lastScan: "2 minutes ago",
    createdAt: "2024-01-15",
    destination: "https://shop.example.com/winter-sale",
    category: "Marketing"
  },
  {
    id: "qr_002",
    name: "Product Manual",
    slug: "prod-manual-xyz",
    status: "active",
    totalScans: 1456,
    lastScan: "1 hour ago",
    createdAt: "2024-01-10",
    destination: "https://docs.example.com/manual-xyz",
    category: "Support"
  },
  {
    id: "qr_003",
    name: "App Download",
    slug: "app-download",
    status: "active",
    totalScans: 3921,
    lastScan: "5 minutes ago",
    createdAt: "2024-01-05",
    destination: "https://app.example.com/download",
    category: "Product"
  },
  {
    id: "qr_004",
    name: "Event Registration",
    slug: "event-2024-reg",
    status: "disabled",
    totalScans: 892,
    lastScan: "2 days ago",
    createdAt: "2024-01-01",
    destination: "https://events.example.com/register",
    category: "Events"
  }
];

function QRCodeDetailsModal({ qrCode, isOpen, onClose }: { 
  qrCode: QRCodeData; 
  isOpen: boolean; 
  onClose: () => void;
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card border-2 border-cyan-400/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-gradient flex items-center gap-2">
            <QrCode className="w-5 h-5 text-cyan-400" />
            QR Code Details
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          {/* QR Code Preview */}
          <div className="flex items-center justify-center p-8 glass-card border-2 border-cyan-400/20 rounded-xl">
            <div className="w-48 h-48 bg-white rounded-lg flex items-center justify-center">
              <QrCode className="w-32 h-32 text-black" />
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 space-y-2">
              <h4 className="font-medium text-cyan-400">Basic Info</h4>
              <div className="space-y-2 text-sm">
                <div><span className="text-muted-foreground">Name:</span> {qrCode.name}</div>
                <div><span className="text-muted-foreground">Slug:</span> {qrCode.slug}</div>
                <div><span className="text-muted-foreground">Category:</span> {qrCode.category}</div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={qrCode.status === 'active' ? 'default' : 'secondary'}>
                    {qrCode.status}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="glass-card p-4 space-y-2">
              <h4 className="font-medium text-emerald-400">Analytics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-muted-foreground" />
                  <span>{qrCode.totalScans.toLocaleString()} total scans</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>Last scan: {qrCode.lastScan}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Created: {new Date(qrCode.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Destination */}
          <div className="glass-card p-4">
            <h4 className="font-medium text-yellow-400 mb-2">Destination URL</h4>
            <div className="flex items-center gap-2 p-3 bg-black/20 rounded-lg border border-white/10">
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
              <span className="font-mono text-sm text-cyan-400 truncate">{qrCode.destination}</span>
              <Button size="sm" variant="ghost" className="ml-auto">
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-white/10">
            <Button className="flex-1 glass-hover">
              <Download className="w-4 h-4 mr-2" />
              Download PNG
            </Button>
            <Button variant="outline" className="flex-1 glass-hover">
              <Edit className="w-4 h-4 mr-2" />
              Edit Code
            </Button>
            <Button variant="outline" className="glass-hover">
              <Activity className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function QRCodesGlass() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedQR, setSelectedQR] = useState<QRCodeData | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const filteredCodes = mockQRCodes.filter(code => {
    const matchesSearch = code.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         code.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || code.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || code.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      disabled: "secondary",
      archived: "outline"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "text-emerald-400",
      disabled: "text-yellow-400",
      archived: "text-red-400"
    };
    return colors[status as keyof typeof colors] || "text-gray-400";
  };

  const handleViewDetails = (qrCode: QRCodeData) => {
    setSelectedQR(qrCode);
    setIsDetailsOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 border-2 border-cyan-400/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-2">QR Code Management</h1>
            <p className="text-muted-foreground">
              Manage and track your QR codes in one place
            </p>
          </div>
          <Button className="glow-cyan glass-hover">
            <QrCode className="w-4 h-4 mr-2" />
            Create New QR Code
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="glass-card border-2 border-cyan-400/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Codes</p>
                <p className="text-2xl font-bold text-gradient">{mockQRCodes.length}</p>
              </div>
              <QrCode className="w-8 h-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-2 border-emerald-400/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-gradient">
                  {mockQRCodes.filter(c => c.status === 'active').length}
                </p>
              </div>
              <Activity className="w-8 h-8 text-emerald-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-2 border-purple-400/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Scans</p>
                <p className="text-2xl font-bold text-gradient">
                  {mockQRCodes.reduce((sum, code) => sum + code.totalScans, 0).toLocaleString()}
                </p>
              </div>
              <Eye className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-2 border-yellow-400/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Performance</p>
                <p className="text-2xl font-bold text-gradient">+12.4%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-card border-2 border-white/10">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search QR codes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass-hover"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 glass-hover">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="glass-card border-glass-border">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="disabled">Disabled</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40 glass-hover">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="glass-card border-glass-border">
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
                <SelectItem value="Support">Support</SelectItem>
                <SelectItem value="Product">Product</SelectItem>
                <SelectItem value="Events">Events</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="glass-hover">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* QR Codes Table */}
      <Card className="glass-card border-2 border-white/10">
        <CardHeader>
          <CardTitle className="text-gradient">Your QR Codes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-white/10 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-white/5">
                  <TableHead className="text-cyan-400">Name</TableHead>
                  <TableHead className="text-cyan-400">Status</TableHead>
                  <TableHead className="text-cyan-400">Category</TableHead>
                  <TableHead className="text-cyan-400">Scans</TableHead>
                  <TableHead className="text-cyan-400">Last Activity</TableHead>
                  <TableHead className="text-cyan-400">Created</TableHead>
                  <TableHead className="text-cyan-400 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCodes.map((code) => (
                  <TableRow 
                    key={code.id} 
                    className="border-white/10 hover:bg-white/5 glass-hover cursor-pointer"
                    onClick={() => handleViewDetails(code)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 flex items-center justify-center">
                          <QrCode className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <p className="font-medium">{code.name}</p>
                          <p className="text-xs text-muted-foreground">{code.slug}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          code.status === 'active' ? 'bg-emerald-400' :
                          code.status === 'disabled' ? 'bg-yellow-400' : 'bg-red-400'
                        }`} />
                        {getStatusBadge(code.status)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="glass-card">
                        {code.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{code.totalScans.toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{code.lastScan}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(code.createdAt).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="sm" className="glass-hover">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="glass-card border-glass-border" align="end">
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-400 focus:text-red-400"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* QR Code Details Modal */}
      {selectedQR && (
        <QRCodeDetailsModal
          qrCode={selectedQR}
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
        />
      )}
    </div>
  );
}