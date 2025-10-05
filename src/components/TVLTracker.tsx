import React, { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { TVLSnapshot } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency } from '../utils/format';
import { TrendingUp, TrendingDown, ArrowRightLeft } from 'lucide-react';

export function TVLTracker() {
  const [tvlData, setTvlData] = useState<TVLSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await mockDataService.getTVLData();
      // Sort by TVL descending
      data.sort((a, b) => b.totalValueLocked - a.totalValueLocked);
      setTvlData(data);
      setIsLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const getFlowIcon = (direction: string) => {
    switch (direction) {
      case 'inflow': return <TrendingUp className="w-4 h-4 text-success" />;
      case 'outflow': return <TrendingDown className="w-4 h-4 text-error" />;
      default: return <ArrowRightLeft className="w-4 h-4 text-text-muted" />;
    }
  };

  const getFlowBadge = (flow24h: number) => {
    if (flow24h > 50000000) {
      return <Badge variant="success">Hot 🔥</Badge>;
    } else if (flow24h < -50000000) {
      return <Badge variant="error">Bleeding</Badge>;
    }
    return null;
  };

  const formatFlowAmount = (amount: number) => {
    const isPositive = amount >= 0;
    const absAmount = Math.abs(amount);
    return `${isPositive ? '+' : '-'}${formatCurrency(absAmount)}`;
  };

  return (
    <div className="space-y-lg">
      <div>
        <h2 className="text-2xl font-semibold">L2 Capital Flow Tracker</h2>
        <p className="text-text-muted">
          Track Total Value Locked and capital movements across Layer-2 networks
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {tvlData.map(data => {
          const chain = L2_CHAINS.find(c => c.chainId === data.chainId);
          if (!chain) return null;
          
          return (
            <MetricCard key={chain.chainId} isLoading={isLoading}>
              <div className="space-y-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ChainLogo 
                      chainName={chain.name} 
                      color={chain.color}
                      size="md" 
                    />
                    <div>
                      <h3 className="font-semibold">{chain.name}</h3>
                      <p className="text-sm text-text-muted">{chain.shortName}</p>
                    </div>
                  </div>
                  {getFlowBadge(data.netFlow24h)}
                </div>

                <div className="space-y-md">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-text-muted">Total Value Locked</span>
                    </div>
                    <div className="text-2xl font-bold">
                      {formatCurrency(data.totalValueLocked)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-md">
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        {getFlowIcon(data.flowDirection)}
                        <span className="text-sm text-text-muted">24h Flow</span>
                      </div>
                      <div className={`font-semibold ${
                        data.netFlow24h > 0 ? 'text-success' : 
                        data.netFlow24h < 0 ? 'text-error' : 'text-text-muted'
                      }`}>
                        {formatFlowAmount(data.netFlow24h)}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-sm text-text-muted">7d Flow</span>
                      </div>
                      <div className={`font-semibold ${
                        data.netFlow7d > 0 ? 'text-success' : 
                        data.netFlow7d < 0 ? 'text-error' : 'text-text-muted'
                      }`}>
                        {formatFlowAmount(data.netFlow7d)}
                      </div>
                    </div>
                  </div>

                  {Math.abs(data.netFlow7d) > 100000000 && (
                    <div className="pt-sm border-t border-border/50">
                      <Badge 
                        variant={data.netFlow7d > 0 ? "success" : "warning"}
                        size="sm"
                      >
                        {data.netFlow7d > 0 ? 'Major Inflow' : 'Capital Outflow'} This Week
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </MetricCard>
          );
        })}
      </div>
    </div>
  );
}