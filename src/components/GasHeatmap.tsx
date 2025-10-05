import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { GasFeeSnapshot } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency } from '../utils/format';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Zap, AlertCircle, TrendingDown, Bell } from 'lucide-react';

export function GasHeatmap() {
  const [gasData, setGasData] = useState<GasFeeSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [selectedChain, setSelectedChain] = useState<number | null>(null);
  const [alertThreshold, setAlertThreshold] = useState<number>(0.01);
  const { subscription } = useSubscription();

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

  const handleSetAlert = (chainId: number) => {
    setSelectedChain(chainId);
    setShowAlertModal(true);
  };

  const handleCreateAlert = () => {
    // In a real app, this would save to backend
    alert(`Alert set for ${L2_CHAINS.find(c => c.chainId === selectedChain)?.name}: Notify when gas < ${alertThreshold} gwei`);
    setShowAlertModal(false);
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
        <div className="flex items-center gap-2">
          <Badge variant="success" size="sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse mr-1"></div>
            Live
          </Badge>
          {subscription === 'premium' && (
            <button
              onClick={() => setShowAlertModal(true)}
              className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors"
            >
              <Bell className="w-4 h-4" />
              Set Alert
            </button>
          )}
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

                    {savings && savings > 0 && (
                      <div className="pt-sm border-t border-border/50">
                        <Badge variant="success" size="sm">
                          Save {savings}% vs Ethereum
                        </Badge>
                      </div>
                    )}

                    {subscription === 'premium' && (
                      <div className="pt-sm border-t border-border/50">
                        <button
                          onClick={() => handleSetAlert(chain.chainId)}
                          className="flex items-center gap-1 text-xs text-accent hover:text-accent-hover transition-colors"
                        >
                          <Bell className="w-3 h-3" />
                          Set Alert
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </MetricCard>
          );
        })}
      </div>

      {/* Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-surface border border-border rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Set Gas Alert</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Chain</label>
                <select
                  value={selectedChain || ''}
                  onChange={(e) => setSelectedChain(Number(e.target.value))}
                  className="w-full bg-surface border border-border rounded px-3 py-2"
                >
                  <option value="">Select a chain</option>
                  {L2_CHAINS.map(chain => (
                    <option key={chain.chainId} value={chain.chainId}>
                      {chain.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Alert when gas price drops below (gwei)
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(Number(e.target.value))}
                  className="w-full bg-surface border border-border rounded px-3 py-2"
                  placeholder="0.01"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCreateAlert}
                disabled={!selectedChain}
                className="flex-1 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Create Alert
              </button>
              <button
                onClick={() => setShowAlertModal(false)}
                className="flex-1 bg-surface hover:bg-surface-hover border border-border px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}