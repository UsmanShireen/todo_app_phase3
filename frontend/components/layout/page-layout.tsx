'use client';

import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

interface PageLayoutProps {
  children: React.ReactNode;
  hideNavbar?: boolean;
  hideFooter?: boolean;
}

const PageLayout = ({ children, hideNavbar = false, hideFooter = false }: PageLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      {!hideNavbar && <Navbar />}

      <main className="flex-grow">
        {children}
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default PageLayout;