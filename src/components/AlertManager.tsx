import { useState, useEffect } from 'react';
import { Badge } from './ui/Badge';
import { MetricCard } from './ui/MetricCard';
import { ChainLogo } from './ui/ChainLogo';
import { Alert } from '../types';
import { L2_CHAINS } from '../data/chains';
import { useSubscription } from '../contexts/SubscriptionContext';
import { 
  Bell, 
  Plus, 
  Trash2, 
  Zap,
  TrendingUp,
  DollarSign,
  Users,
  X
} from 'lucide-react';

interface AlertManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AlertManager({ isOpen, onClose }: AlertManagerProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAlert, setNewAlert] = useState({
    chainId: 0,
    alertType: 'gasFee' as Alert['alertType'],
    threshold: { value: 0.01, operator: 'below' }
  });
  const { subscription } = useSubscription();

  // Mock alerts data
  useEffect(() => {
    const mockAlerts: Alert[] = [
      {
        id: '1',
        userId: 'user1',
        chainId: 8453,
        alertType: 'gasFee',
        threshold: { value: 0.01, operator: 'below' },
        isActive: true
      },
      {
        id: '2',
        userId: 'user1',
        chainId: 42161,
        alertType: 'tvlChange',
        threshold: { value: 10, operator: 'increase', timeframe: '24h' },
        isActive: true,
        webhookUrl: 'https://discord.com/api/webhooks/...'
      }
    ];
    setAlerts(mockAlerts);
  }, []);

  const handleCreateAlert = () => {
    if (newAlert.chainId === 0) return;
    
    const alert: Alert = {
      id: Date.now().toString(),
      userId: 'user1',
      chainId: newAlert.chainId,
      alertType: newAlert.alertType,
      threshold: newAlert.threshold,
      isActive: true
    };
    
    setAlerts([...alerts, alert]);
    setShowCreateModal(false);
    setNewAlert({
      chainId: 0,
      alertType: 'gasFee',
      threshold: { value: 0.01, operator: 'below' }
    });
  };

  const handleDeleteAlert = (alertId: string) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
  };

  const toggleAlert = (alertId: string) => {
    setAlerts(alerts.map(a => 
      a.id === alertId ? { ...a, isActive: !a.isActive } : a
    ));
  };

  const getAlertTypeIcon = (type: Alert['alertType']) => {
    switch (type) {
      case 'gasFee': return <Zap className="w-4 h-4" />;
      case 'txSpeed': return <TrendingUp className="w-4 h-4" />;
      case 'tvlChange': return <DollarSign className="w-4 h-4" />;
      case 'newProtocol': return <Users className="w-4 h-4" />;
    }
  };

  const getAlertTypeLabel = (type: Alert['alertType']) => {
    switch (type) {
      case 'gasFee': return 'Gas Fee';
      case 'txSpeed': return 'Transaction Speed';
      case 'tvlChange': return 'TVL Change';
      case 'newProtocol': return 'New Protocol';
    }
  };

  const formatThreshold = (alert: Alert) => {
    switch (alert.alertType) {
      case 'gasFee':
        return `${alert.threshold.operator} ${alert.threshold.value} gwei`;
      case 'tvlChange':
        return `${alert.threshold.operator} ${alert.threshold.value}% in ${alert.threshold.timeframe}`;
      default:
        return JSON.stringify(alert.threshold);
    }
  };

  if (!isOpen) return null;

  if (subscription === 'free') {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-surface border border-border rounded-lg p-6 max-w-md w-full mx-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Alert System</h3>
            <button onClick={onClose} className="text-text-muted hover:text-text">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h4 className="text-lg font-semibold mb-2">Premium Feature</h4>
            <p className="text-text-muted mb-4">
              Upgrade to Premium to set up real-time alerts for gas fees, TVL changes, and new protocol launches.
            </p>
            <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-surface border border-border rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-semibold">Alert Manager</h3>
            <Badge variant="success" size="sm">Premium</Badge>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Alert
            </button>
            <button onClick={onClose} className="text-text-muted hover:text-text">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {alerts.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-text-muted mx-auto mb-4 opacity-50" />
              <h4 className="text-lg font-semibold mb-2">No alerts configured</h4>
              <p className="text-text-muted mb-4">
                Create your first alert to get notified about important events.
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Create Alert
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {alerts.map(alert => {
                const chain = L2_CHAINS.find(c => c.chainId === alert.chainId);
                if (!chain) return null;

                return (
                  <MetricCard key={alert.id}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3">
                          <ChainLogo chainName={chain.name} color={chain.color} size="sm" />
                          <div>
                            <div className="flex items-center gap-2">
                              {getAlertTypeIcon(alert.alertType)}
                              <span className="font-semibold">{getAlertTypeLabel(alert.alertType)}</span>
                            </div>
                            <p className="text-sm text-text-muted">
                              {chain.name} • {formatThreshold(alert)}
                            </p>
                          </div>
                        </div>
                        {alert.webhookUrl && (
                          <Badge variant="info" size="sm">Webhook</Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleAlert(alert.id)}
                          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                            alert.isActive 
                              ? 'bg-success/10 text-success border border-success/20' 
                              : 'bg-surface border border-border text-text-muted'
                          }`}
                        >
                          {alert.isActive ? 'Active' : 'Inactive'}
                        </button>
                        <button
                          onClick={() => handleDeleteAlert(alert.id)}
                          className="p-2 text-text-muted hover:text-error transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </MetricCard>
                );
              })}
            </div>
          )}
        </div>

        {/* Create Alert Modal */}
        {showCreateModal && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-surface border border-border rounded-lg p-6 max-w-md w-full mx-4">
              <h4 className="text-lg font-semibold mb-4">Create New Alert</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Chain</label>
                  <select
                    value={newAlert.chainId}
                    onChange={(e) => setNewAlert({...newAlert, chainId: Number(e.target.value)})}
                    className="w-full bg-surface border border-border rounded px-3 py-2"
                  >
                    <option value={0}>Select a chain</option>
                    {L2_CHAINS.map(chain => (
                      <option key={chain.chainId} value={chain.chainId}>
                        {chain.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Alert Type</label>
                  <select
                    value={newAlert.alertType}
                    onChange={(e) => setNewAlert({...newAlert, alertType: e.target.value as Alert['alertType']})}
                    className="w-full bg-surface border border-border rounded px-3 py-2"
                  >
                    <option value="gasFee">Gas Fee</option>
                    <option value="tvlChange">TVL Change</option>
                    <option value="txSpeed">Transaction Speed</option>
                    <option value="newProtocol">New Protocol</option>
                  </select>
                </div>

                {newAlert.alertType === 'gasFee' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Alert when gas price drops below (gwei)
                    </label>
                    <input
                      type="number"
                      step="0.001"
                      value={newAlert.threshold.value}
                      onChange={(e) => setNewAlert({
                        ...newAlert, 
                        threshold: { ...newAlert.threshold, value: Number(e.target.value) }
                      })}
                      className="w-full bg-surface border border-border rounded px-3 py-2"
                      placeholder="0.01"
                    />
                  </div>
                )}
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCreateAlert}
                  disabled={newAlert.chainId === 0}
                  className="flex-1 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Create Alert
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-surface hover:bg-surface-hover border border-border px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}