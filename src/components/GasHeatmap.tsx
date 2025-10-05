import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { GasFeeSnapshot } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency } from '../utils/format';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Zap, AlertCircle, TrendingDown, Bell, BellRing, Settings } from 'lucide-react';

export function GasHeatmap() {
  const [gasData, setGasData] = useState<GasFeeSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAlertModal, setShowAlertModal] = useState<number | null>(null);
  const { subscription, user, alerts, addAlert, updateAlert } = useSubscription();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await mockDataService.getGasFees();
      setGasData(data);
      setIsLoading(false);
    };

    fetchData();

    // Update every 30 seconds for free, 10 seconds for premium
    const interval = setInterval(fetchData, subscription === 'premium' ? 10000 : 30000);
    return () => clearInterval(interval);
  }, [subscription]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low': return 'bg-gradient-to-br from-success/20 to-success/10 border-success/30';
      case 'medium': return 'bg-gradient-to-br from-warning/20 to-warning/10 border-warning/30';
      case 'high': return 'bg-gradient-to-br from-error/20 to-error/10 border-error/30';
      default: return 'bg-surface border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'low': return <TrendingDown className="w-4 h-4 text-success" />;
      case 'medium': return <AlertCircle className="w-4 h-4 text-warning" />;
      case 'high': return <Zap className="w-4 h-4 text-error" />;
      default: return null;
    }
  };

  const getSavingsVsEthereum = (chainGas: GasFeeSnapshot, ethGas: GasFeeSnapshot) => {
    if (chainGas.chainId === 1) return null;
    const savings = ((ethGas.swapCost - chainGas.swapCost) / ethGas.swapCost) * 100;
    return Math.round(savings);
  };

  const ethereumGas = gasData.find(d => d.chainId === 1);

  const setAlert = (chainId: number, threshold: number) => {
    if (!user) return;
    
    addAlert({
      chainId,
      alertType: 'gasFee',
      threshold: { gasPrice: threshold },
      isActive: true
    });
    setShowAlertModal(null);
  };

  const toggleAlert = (chainId: number) => {
    const alert = alerts.find(a => a.chainId === chainId && a.alertType === 'gasFee');
    if (alert) {
      updateAlert(alert.id, { isActive: !alert.isActive });
    }
  };

  const hasActiveAlert = (chainId: number) => {
    const alert = alerts.find(a => a.chainId === chainId && a.alertType === 'gasFee' && a.isActive);
    const gasSnapshot = gasData.find(d => d.chainId === chainId);
    return alert && gasSnapshot && gasSnapshot.gasPrice <= alert.threshold.gasPrice;
  };

  const getChainAlert = (chainId: number) => {
    return alerts.find(a => a.chainId === chainId && a.alertType === 'gasFee');
  };

  const AlertModal = ({ chainId }: { chainId: number }) => {
    const [threshold, setThreshold] = useState(0.01);
    const chain = L2_CHAINS.find(c => c.chainId === chainId);
    const existingAlert = getChainAlert(chainId);
    
    if (!user) {
      return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface border border-border rounded-lg p-lg max-w-md w-full mx-md">
            <h3 className="text-lg font-semibold mb-md">Sign In Required</h3>
            <p className="text-text-muted mb-md">
              Please sign in to set up gas fee alerts and track your favorite protocols.
            </p>
            <button
              onClick={() => setShowAlertModal(null)}
              className="w-full bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded font-medium"
            >
              Close
            </button>
          </div>
        </div>
      );
    }
    
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-surface border border-border rounded-lg p-lg max-w-md w-full mx-md">
          <h3 className="text-lg font-semibold mb-md">
            {existingAlert ? 'Update' : 'Set'} Gas Alert for {chain?.name}
          </h3>
          <p className="text-text-muted mb-md">
            Get notified when gas fees drop below your threshold
            {subscription === 'premium' && (
              <Badge variant="success" size="sm" className="ml-2">
                Real-time alerts
              </Badge>
            )}
          </p>
          
          <div className="space-y-md">
            <div>
              <label className="block text-sm font-medium mb-2">
                Alert when gas price drops below:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.001"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="flex-1 bg-surface border border-border rounded px-3 py-2"
                  placeholder="0.01"
                />
                <span className="text-text-muted">gwei</span>
              </div>
            </div>
            
            <div className="flex gap-2 pt-md">
              <button
                onClick={() => setAlert(chainId, threshold)}
                className="flex-1 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded font-medium"
              >
                Set Alert
              </button>
              <button
                onClick={() => setShowAlertModal(null)}
                className="px-4 py-2 border border-border rounded hover:bg-surface-hover"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Live Gas Fee Heatmap</h2>
          <p className="text-text-muted">
            Real-time gas costs across Layer-2 networks
            {subscription === 'premium' && (
              <Badge variant="info" className="ml-2">Updates every 10s</Badge>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg">
        {L2_CHAINS.map(chain => {
          const data = gasData.find(d => d.chainId === chain.chainId);
          const savings = ethereumGas && data ? getSavingsVsEthereum(data, ethereumGas) : null;
          
          return (
            <MetricCard
              key={chain.chainId}
              isLoading={isLoading}
              className={data ? getStatusColor(data.status) : 'bg-surface border-border'}
            >
              <div className="space-y-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ChainLogo 
                      chainName={chain.name} 
                      color={chain.color}
                      size="md" 
                    />
                    <div>
                      <h3 className="font-semibold">{chain.shortName}</h3>
                      <p className="text-sm text-text-muted">{chain.name}</p>
                    </div>
                  </div>
                  {data && getStatusIcon(data.status)}
                </div>

                {data && (
                  <div className="space-y-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-text-muted">Gas Price</span>
                      <span className="font-mono text-lg font-semibold">
                        {data.gasPrice < 1 
                          ? `${data.gasPrice.toFixed(3)} gwei`
                          : `${data.gasPrice.toFixed(1)} gwei`
                        }
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-text-muted">Swap Cost</span>
                      <span className="font-mono">
                        {formatCurrency(data.swapCost)}
                      </span>
                    </div>

                    <div className="pt-sm border-t border-border/50 space-y-sm">
                      {savings && savings > 0 && (
                        <Badge variant="success" size="sm">
                          Save {savings}% vs Ethereum
                        </Badge>
                      )}
                      
                      <div className="flex items-center justify-between">
                        {user ? (
                          getChainAlert(chain.chainId) ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => toggleAlert(chain.chainId)}
                                className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
                                  hasActiveAlert(chain.chainId)
                                    ? 'bg-success/20 text-success border border-success/30'
                                    : 'bg-warning/20 text-warning border border-warning/30'
                                }`}
                              >
                                {hasActiveAlert(chain.chainId) ? (
                                  <>
                                    <BellRing className="w-3 h-3" />
                                    Alert Active!
                                  </>
                                ) : (
                                  <>
                                    <Bell className="w-3 h-3" />
                                    Alert: {getChainAlert(chain.chainId)?.threshold.gasPrice} gwei
                                  </>
                                )}
                              </button>
                              <button
                                onClick={() => setShowAlertModal(chain.chainId)}
                                className="text-xs text-text-muted hover:text-text"
                              >
                                <Settings className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setShowAlertModal(chain.chainId)}
                              className="flex items-center gap-1 text-xs text-accent hover:text-accent-hover"
                            >
                              <Bell className="w-3 h-3" />
                              Set Alert
                            </button>
                          )
                        ) : (
                          <button
                            onClick={() => setShowAlertModal(chain.chainId)}
                            className="flex items-center gap-1 text-xs text-text-muted"
                            disabled
                          >
                            <Bell className="w-3 h-3" />
                            Sign in for alerts
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </MetricCard>
          );
        })}
      </div>
      
      {showAlertModal && <AlertModal chainId={showAlertModal} />}
    </div>
  );
}