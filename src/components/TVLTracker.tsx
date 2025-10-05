import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { TVLSnapshot } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency } from '../utils/format';
import { useSubscription } from '../contexts/SubscriptionContext';
import { TrendingUp, TrendingDown, ArrowRightLeft, BarChart3, Calendar, Crown } from 'lucide-react';

export function TVLTracker() {
  const [tvlData, setTvlData] = useState<TVLSnapshot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('7d');
  const { subscription } = useSubscription();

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

  const getTimeframeFlow = (data: TVLSnapshot) => {
    return timeframe === '7d' ? data.netFlow7d : data.netFlow24h;
  };

  const totalTVL = tvlData.reduce((sum, data) => sum + data.totalValueLocked, 0);
  const totalFlow = tvlData.reduce((sum, data) => sum + getTimeframeFlow(data), 0);

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">L2 Capital Flow Tracker</h2>
          <p className="text-text-muted">
            Track Total Value Locked and capital movements across Layer-2 networks
          </p>
        </div>
        
        <div className="flex items-center gap-md">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-text-muted" />
            <select 
              value={timeframe} 
              onChange={(e) => setTimeframe(e.target.value as '7d' | '30d' | '90d')}
              className="bg-surface border border-border rounded px-3 py-1 text-sm"
              disabled={timeframe !== '7d' && subscription === 'free'}
            >
              <option value="7d">7 Days</option>
              <option value="30d">30 Days {subscription === 'free' && '(Premium)'}</option>
              <option value="90d">90 Days {subscription === 'free' && '(Premium)'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-lg">
        <MetricCard isLoading={isLoading}>
          <div className="text-center space-y-sm">
            <div className="flex items-center justify-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent" />
              <span className="text-sm text-text-muted">Total L2 TVL</span>
            </div>
            <div className="text-2xl font-bold">{formatCurrency(totalTVL)}</div>
          </div>
        </MetricCard>

        <MetricCard isLoading={isLoading}>
          <div className="text-center space-y-sm">
            <div className="flex items-center justify-center gap-2">
              {totalFlow > 0 ? (
                <TrendingUp className="w-5 h-5 text-success" />
              ) : (
                <TrendingDown className="w-5 h-5 text-error" />
              )}
              <span className="text-sm text-text-muted">Net Flow ({timeframe})</span>
            </div>
            <div className={`text-2xl font-bold ${totalFlow > 0 ? 'text-success' : 'text-error'}`}>
              {totalFlow > 0 ? '+' : ''}{formatCurrency(Math.abs(totalFlow))}
            </div>
          </div>
        </MetricCard>

        <MetricCard isLoading={isLoading}>
          <div className="text-center space-y-sm">
            <div className="flex items-center justify-center gap-2">
              <Crown className="w-5 h-5 text-warning" />
              <span className="text-sm text-text-muted">Top Gainer</span>
            </div>
            <div className="text-lg font-bold">
              {tvlData.length > 0 && (
                <>
                  {L2_CHAINS.find(c => c.chainId === 
                    tvlData.reduce((max, curr) => 
                      getTimeframeFlow(curr) > getTimeframeFlow(max) ? curr : max
                    ).chainId
                  )?.shortName}
                </>
              )}
            </div>
          </div>
        </MetricCard>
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
                        <span className="text-sm text-text-muted">
                          {timeframe === '7d' ? '7d' : '24h'} Flow
                        </span>
                      </div>
                      <div className={`font-semibold ${
                        getTimeframeFlow(data) > 0 ? 'text-success' : 
                        getTimeframeFlow(data) < 0 ? 'text-error' : 'text-text-muted'
                      }`}>
                        {formatFlowAmount(getTimeframeFlow(data))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-sm text-text-muted">Market Share</span>
                      </div>
                      <div className="font-semibold">
                        {((data.totalValueLocked / totalTVL) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  {/* Flow visualization bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span>Flow Trend</span>
                      <span>{timeframe}</span>
                    </div>
                    <div className="h-2 bg-surface rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          getTimeframeFlow(data) > 0 
                            ? 'bg-gradient-to-r from-success/50 to-success' 
                            : getTimeframeFlow(data) < 0
                            ? 'bg-gradient-to-r from-error/50 to-error'
                            : 'bg-text-muted/30'
                        }`}
                        style={{ 
                          width: `${Math.min(100, Math.abs(getTimeframeFlow(data)) / 1000000000 * 100)}%` 
                        }}
                      />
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