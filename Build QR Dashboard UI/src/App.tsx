import { useState } from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { Dashboard } from './components/Dashboard';
import { QRCodesList } from './components/QRCodesList';
import { QRCodeDetail } from './components/QRCodeDetail';
import { CreateQRCodeDrawer } from './components/CreateQRCodeDrawer';
import { Page, QRCode } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedCode, setSelectedCode] = useState<QRCode | null>(null);
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false);

  const handlePageChange = (page: string) => {
    if (page === 'create') {
      setCreateDrawerOpen(true);
    } else {
      setCurrentPage(page as Page);
      setSelectedCode(null);
    }
  };

  const handleCodeSelect = (code: QRCode) => {
    setSelectedCode(code);
    setCurrentPage('detail');
  };

  const handleCreateNew = () => {
    setCreateDrawerOpen(true);
  };

  const handleSaveQRCode = (data: any) => {
    console.log('Saving QR Code:', data);
    // In a real app, this would save to the backend
    setCurrentPage('codes');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      
      case 'codes':
        return (
          <QRCodesList 
            onCodeSelect={handleCodeSelect}
            onCreateNew={handleCreateNew}
          />
        );
      
      case 'detail':
        return selectedCode ? (
          <QRCodeDetail 
            codeId={selectedCode.id}
            onBack={() => setCurrentPage('codes')}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-yp-text-secondary">No QR code selected</p>
          </div>
        );
      
      case 'analytics':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-semibold text-yp-text-primary">Analytics</h1>
              <p className="text-yp-text-secondary mt-1">Detailed analytics and insights coming soon.</p>
            </div>
          </div>
        );
      
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-semibold text-yp-text-primary">Settings</h1>
              <p className="text-yp-text-secondary mt-1">Manage your account and application settings.</p>
            </div>
          </div>
        );
      
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-yp-bg">
      <DashboardLayout 
        currentPage={currentPage}
        onPageChange={handlePageChange}
      >
        {renderPage()}
      </DashboardLayout>

      <CreateQRCodeDrawer
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
        onSave={handleSaveQRCode}
      />
    </div>
  );
}