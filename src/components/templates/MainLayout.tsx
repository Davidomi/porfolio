import React from 'react';
import { Header } from '../organisms/Header';
import { Footer } from '../organisms/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="top" className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
