import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { TVLSnapshot } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency } from '../utils/format';
import { TrendingUp, TrendingDown, ArrowRightLeft, BarChart3, Eye } from 'lucide-react';

export function TVLTracker() {
  const [tvlData, setTvlData] = useState<TVLSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'cards' | 'flow'>('cards');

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

  const FlowVisualization = () => {
    const maxTVL = Math.max(...tvlData.map(d => d.totalValueLocked));
    
    return (
      <div className="space-y-lg">
        <div className="bg-surface/30 rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Capital Flow Overview</h3>
          <div className="space-y-4">
            {tvlData.map(data => {
              const chain = L2_CHAINS.find(c => c.chainId === data.chainId);
              if (!chain) return null;
              
              const tvlPercentage = (data.totalValueLocked / maxTVL) * 100;
              // const flowIntensity = Math.abs(data.netFlow24h) / 100000000; // Normalize to 0-1
              
              return (
                <div key={chain.chainId} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ChainLogo chainName={chain.name} color={chain.color} size="sm" />
                      <span className="font-medium">{chain.shortName}</span>
                    </div>
                    <div className="text-sm text-text-muted">
                      {formatCurrency(data.totalValueLocked)}
                    </div>
                  </div>
                  
                  <div className="relative">
                    {/* TVL Bar */}
                    <div className="h-6 bg-surface rounded-lg overflow-hidden">
                      <div 
                        className="h-full transition-all duration-500"
                        style={{ 
                          width: `${tvlPercentage}%`,
                          backgroundColor: chain.color,
                          opacity: 0.7
                        }}
                      />
                    </div>
                    
                    {/* Flow Indicator */}
                    <div className="absolute top-0 right-0 h-6 flex items-center pr-2">
                      <div className="flex items-center gap-1">
                        {data.netFlow24h > 0 ? (
                          <TrendingUp className="w-3 h-3 text-success" />
                        ) : data.netFlow24h < 0 ? (
                          <TrendingDown className="w-3 h-3 text-error" />
                        ) : (
                          <ArrowRightLeft className="w-3 h-3 text-text-muted" />
                        )}
                        <span className={`text-xs font-medium ${
                          data.netFlow24h > 0 ? 'text-success' : 
                          data.netFlow24h < 0 ? 'text-error' : 'text-text-muted'
                        }`}>
                          {formatFlowAmount(data.netFlow24h)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">L2 Capital Flow Tracker</h2>
          <p className="text-text-muted">
            Track Total Value Locked and capital movements across Layer-2 networks
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('cards')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'cards' 
                ? 'bg-primary text-white' 
                : 'bg-surface hover:bg-surface-hover border border-border'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Cards
          </button>
          <button
            onClick={() => setViewMode('flow')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'flow' 
                ? 'bg-primary text-white' 
                : 'bg-surface hover:bg-surface-hover border border-border'
            }`}
          >
            <Eye className="w-4 h-4" />
            Flow
          </button>
        </div>
      </div>

      {viewMode === 'flow' ? (
        <FlowVisualization />
      ) : (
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
      )}
    </div>
  );
}