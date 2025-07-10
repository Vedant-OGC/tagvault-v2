import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/Hero';
import { ServerTable } from '@/components/ServerTable';
import { ServerSubmissionModal } from '@/components/modals/ServerSubmissionModal';
import { RemovalRequestModal } from '@/components/modals/RemovalRequestModal';

const Index = () => {
  const [searchValue, setSearchValue] = useState('');
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
  const [isRemovalModalOpen, setIsRemovalModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header 
        onOpenSubmissionModal={() => setIsSubmissionModalOpen(true)}
        onSearchChange={setSearchValue}
        searchValue={searchValue}
      />
      
      <main>
        <Hero />
        
        <ServerTable 
          searchValue={searchValue}
          onOpenRemovalModal={() => setIsRemovalModalOpen(true)}
        />
      </main>

      <Footer />

      {/* Modals */}
      <ServerSubmissionModal 
        isOpen={isSubmissionModalOpen}
        onClose={() => setIsSubmissionModalOpen(false)}
      />
      
      <RemovalRequestModal 
        isOpen={isRemovalModalOpen}
        onClose={() => setIsRemovalModalOpen(false)}
      />
    </div>
  );
};

export default Index;
