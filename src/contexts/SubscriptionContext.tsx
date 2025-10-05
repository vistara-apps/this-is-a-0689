import { createContext, useContext, useState, useEffect } from 'react';
import { UserSubscription, User, Alert } from '../types';

interface SubscriptionContextType {
  subscription: UserSubscription;
  user: User | null;
  alerts: Alert[];
  upgradeSubscription: () => void;
  isLoading: boolean;
  signIn: (email: string) => Promise<void>;
  signOut: () => void;
  addAlert: (alert: Omit<Alert, 'id' | 'userId'>) => void;
  removeAlert: (alertId: string) => void;
  updateAlert: (alertId: string, updates: Partial<Alert>) => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [subscription, setSubscription] = useState<UserSubscription>('free');
  const [user, setUser] = useState<User | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('l2pulse_user');
    const savedAlerts = localStorage.getItem('l2pulse_alerts');
    
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setSubscription(userData.tier);
    }
    
    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts));
    }
  }, []);

  const signIn = async (email: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      tier: 'free',
      createdAt: new Date()
    };
    
    setUser(newUser);
    setSubscription('free');
    localStorage.setItem('l2pulse_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const signOut = () => {
    setUser(null);
    setSubscription('free');
    setAlerts([]);
    localStorage.removeItem('l2pulse_user');
    localStorage.removeItem('l2pulse_alerts');
  };

  const upgradeSubscription = () => {
    if (!user) return;
    
    setIsLoading(true);
    // Simulate API call to upgrade subscription
    setTimeout(() => {
      const updatedUser = { ...user, tier: 'premium' as const };
      setUser(updatedUser);
      setSubscription('premium');
      localStorage.setItem('l2pulse_user', JSON.stringify(updatedUser));
      setIsLoading(false);
    }, 2000);
  };

  const addAlert = (alertData: Omit<Alert, 'id' | 'userId'>) => {
    if (!user) return;
    
    const newAlert: Alert = {
      ...alertData,
      id: `alert_${Date.now()}`,
      userId: user.id
    };
    
    const updatedAlerts = [...alerts, newAlert];
    setAlerts(updatedAlerts);
    localStorage.setItem('l2pulse_alerts', JSON.stringify(updatedAlerts));
  };

  const removeAlert = (alertId: string) => {
    const updatedAlerts = alerts.filter(alert => alert.id !== alertId);
    setAlerts(updatedAlerts);
    localStorage.setItem('l2pulse_alerts', JSON.stringify(updatedAlerts));
  };

  const updateAlert = (alertId: string, updates: Partial<Alert>) => {
    const updatedAlerts = alerts.map(alert => 
      alert.id === alertId ? { ...alert, ...updates } : alert
    );
    setAlerts(updatedAlerts);
    localStorage.setItem('l2pulse_alerts', JSON.stringify(updatedAlerts));
  };

  return (
    <SubscriptionContext.Provider value={{
      subscription,
      user,
      alerts,
      upgradeSubscription,
      isLoading,
      signIn,
      signOut,
      addAlert,
      removeAlert,
      updateAlert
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