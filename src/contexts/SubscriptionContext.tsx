import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserSubscription } from '../types';

interface SubscriptionContextType {
  subscription: UserSubscription;
  upgradeSubscription: () => void;
  isLoading: boolean;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [subscription, setSubscription] = useState<UserSubscription>('free');
  const [isLoading, setIsLoading] = useState(false);

  const upgradeSubscription = () => {
    setIsLoading(true);
    // Simulate API call to upgrade subscription
    setTimeout(() => {
      setSubscription('premium');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <SubscriptionContext.Provider value={{
      subscription,
      upgradeSubscription,
      isLoading
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}