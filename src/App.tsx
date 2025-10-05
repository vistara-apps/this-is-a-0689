import React from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { SubscriptionProvider } from './contexts/SubscriptionContext';

function App() {
  return (
    <SubscriptionProvider>
      <div className="min-h-screen bg-bg text-text">
        <Header />
        <main>
          <Dashboard />
        </main>
      </div>
    </SubscriptionProvider>
  );
}

export default App;