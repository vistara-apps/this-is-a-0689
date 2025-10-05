import React from 'react';
import { Badge } from './ui/Badge';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Zap, Crown, Loader } from 'lucide-react';

export function Header() {
  const { subscription, upgradeSubscription, isLoading } = useSubscription();

  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">L2Pulse</h1>
            </div>
            <Badge variant="info" size="sm">
              Real-time Layer-2 Dashboard
            </Badge>
          </div>

          <div className="flex items-center gap-md">
            {subscription === 'free' ? (
              <button
                onClick={upgradeSubscription}
                disabled={isLoading}
                className="flex items-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                {isLoading ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Crown className="w-4 h-4" />
                )}
                {isLoading ? 'Upgrading...' : 'Upgrade to Premium'}
              </button>
            ) : (
              <Badge variant="success" className="flex items-center gap-1">
                <Crown className="w-3 h-3" />
                Premium Active
              </Badge>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}