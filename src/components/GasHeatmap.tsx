import React, { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { GasFeeSnapshot } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency } from '../utils/format';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Zap, AlertCircle, TrendingDown } from 'lucide-react';

export function GasHeatmap() {
  const [gasData, setGasData] = useState<GasFeeSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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

                    {savings && savings > 0 && (
                      <div className="pt-sm border-t border-border/50">
                        <Badge variant="success" size="sm">
                          Save {savings}% vs Ethereum
                        </Badge>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </MetricCard>
          );
        })}
      </div>
    </div>
  );
}