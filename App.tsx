import React from 'react';
import { AppProvider, useApp } from './components/AppContext';
import { Header, Hero, ServicesList, PortfolioList, InsightsList, ContactSection, Footer } from './components/PublicComponents';
import { AdminDashboard } from './components/AdminDashboard';

const MainContent: React.FC = () => {
  const { isAdmin } = useApp();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <ServicesList />
        <PortfolioList />
        <InsightsList />
        <ContactSection />
      </main>
      <Footer />
      {isAdmin && <AdminDashboard />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
};

export default App;
