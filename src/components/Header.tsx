import { useState } from 'react';
import { Badge } from './ui/Badge';
import { AlertManager } from './AlertManager';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Zap, Crown, Loader, Bell } from 'lucide-react';

export function Header() {
  const [showAlertManager, setShowAlertManager] = useState(false);
  const { subscription, upgradeSubscription, isLoading } = useSubscription();

  return (
    <>
      <header className="border-b border-border bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-bold">L2Pulse</h1>
              </div>
              <Badge variant="info" size="sm" className="hidden sm:flex">
                Real-time Layer-2 Dashboard
              </Badge>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setShowAlertManager(true)}
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-surface hover:bg-surface-hover border border-border rounded-lg text-sm font-medium transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Alerts</span>
              </button>
              
              {subscription === 'free' ? (
                <button
                  onClick={upgradeSubscription}
                  disabled={isLoading}
                  className="flex items-center gap-1 sm:gap-2 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  {isLoading ? (
                    <Loader className="w-4 h-4 animate-spin" />
                  ) : (
                    <Crown className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline">
                    {isLoading ? 'Upgrading...' : 'Upgrade to Premium'}
                  </span>
                  <span className="sm:hidden">
                    {isLoading ? 'Upgrading...' : 'Premium'}
                  </span>
                </button>
              ) : (
                <Badge variant="success" className="flex items-center gap-1">
                  <Crown className="w-3 h-3" />
                  <span className="hidden sm:inline">Premium Active</span>
                  <span className="sm:hidden">Premium</span>
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      <AlertManager 
        isOpen={showAlertManager} 
        onClose={() => setShowAlertManager(false)} 
      />
    </>
  );
}