import { Badge } from './ui/Badge';
import { useSubscription } from '../contexts/SubscriptionContext';
import { 
  Zap, 
  Bell, 
  Webhook, 
  BarChart3, 
  Key, 
  Headphones,
  Check,
  Crown,
  ArrowRight
} from 'lucide-react';

export function PremiumFeatures() {
  const { subscription, upgradeSubscription, isLoading, features } = useSubscription();

  if (subscription === 'premium') {
    return (
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Crown className="w-6 h-6 text-primary" />
            <div>
              <h3 className="text-lg font-semibold">Premium Active</h3>
              <p className="text-sm text-text-muted">
                You have access to all premium features
              </p>
            </div>
          </div>
          <Badge variant="success" className="flex items-center gap-1">
            <Crown className="w-3 h-3" />
            Premium
          </Badge>
        </div>
      </div>
    );
  }

  const premiumFeatures = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Real-time Data',
      description: 'Updates every 10 seconds instead of 30 seconds',
      enabled: features.realTimeData
    },
    {
      icon: <Bell className="w-5 h-5" />,
      title: 'Custom Alerts',
      description: 'Set gas fee thresholds and get instant notifications',
      enabled: features.alerts
    },
    {
      icon: <Webhook className="w-5 h-5" />,
      title: 'Webhooks',
      description: 'Connect to Discord, Telegram, or custom endpoints',
      enabled: features.webhooks
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: 'Historical Data',
      description: 'Access 30-day charts and trend analysis',
      enabled: features.historicalData
    },
    {
      icon: <Key className="w-5 h-5" />,
      title: 'API Access',
      description: 'Programmatic access to all L2Pulse data',
      enabled: features.apiAccess
    },
    {
      icon: <Headphones className="w-5 h-5" />,
      title: 'Priority Support',
      description: '24/7 support with faster response times',
      enabled: features.prioritySupport
    }
  ];

  return (
    <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Unlock Premium Features</h3>
          <p className="text-text-muted">
            Get real-time alerts, historical data, and API access for just $9/month
          </p>
        </div>
        <button
          onClick={upgradeSubscription}
          disabled={isLoading}
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Upgrading...
            </>
          ) : (
            <>
              <Crown className="w-4 h-4" />
              Upgrade to Premium
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {premiumFeatures.map((feature, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-4 bg-surface/50 rounded-lg border border-border/50"
          >
            <div className={`p-2 rounded-lg ${
              feature.enabled 
                ? 'bg-success/10 text-success' 
                : 'bg-primary/10 text-primary'
            }`}>
              {feature.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-sm">{feature.title}</h4>
                {feature.enabled && (
                  <Check className="w-4 h-4 text-success" />
                )}
              </div>
              <p className="text-xs text-text-muted">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border/50">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="text-text-muted">Free Plan:</span>
            <span>30-second updates • Basic features</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-text-muted">Premium Plan:</span>
            <span className="font-semibold">$9/month • All features unlocked</span>
          </div>
        </div>
      </div>
    </div>
  );
}