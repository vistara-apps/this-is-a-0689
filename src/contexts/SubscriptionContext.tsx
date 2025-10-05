import { createContext, useContext, useState } from 'react';
import { UserSubscription } from '../types';

interface SubscriptionContextType {
  subscription: UserSubscription;
  upgradeSubscription: () => void;
  isLoading: boolean;
  features: {
    realTimeData: boolean;
    alerts: boolean;
    webhooks: boolean;
    historicalData: boolean;
    apiAccess: boolean;
    prioritySupport: boolean;
  };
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

  const features = {
    realTimeData: subscription === 'premium',
    alerts: subscription === 'premium',
    webhooks: subscription === 'premium',
    historicalData: subscription === 'premium',
    apiAccess: subscription === 'premium',
    prioritySupport: subscription === 'premium'
  };

  return (
    <SubscriptionContext.Provider value={{
      subscription,
      upgradeSubscription,
      isLoading,
      features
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