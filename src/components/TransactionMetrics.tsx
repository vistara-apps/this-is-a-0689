import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { TransactionMetric } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { Clock, AlertTriangle, Activity, CheckCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function TransactionMetrics() {
  const [metrics, setMetrics] = useState<TransactionMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [previousMetrics, setPreviousMetrics] = useState<TransactionMetric[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await mockDataService.getTransactionMetrics();
      setPreviousMetrics(metrics); // Store previous data for trend comparison
      setMetrics(data);
      setIsLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (current: number, previous: number | undefined, isLowerBetter: boolean = false) => {
    if (!previous) return <Minus className="w-3 h-3 text-text-muted" />;
    
    const isImproving = isLowerBetter ? current < previous : current > previous;
    const isWorsening = isLowerBetter ? current > previous : current < previous;
    
    if (isImproving) return <TrendingUp className="w-3 h-3 text-success" />;
    if (isWorsening) return <TrendingDown className="w-3 h-3 text-error" />;
    return <Minus className="w-3 h-3 text-text-muted" />;
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getSequencerStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <Badge variant="success"><CheckCircle className="w-3 h-3 mr-1" />Online</Badge>;
      case 'degraded':
        return <Badge variant="warning"><AlertTriangle className="w-3 h-3 mr-1" />Degraded</Badge>;
      case 'offline':
        return <Badge variant="error"><AlertTriangle className="w-3 h-3 mr-1" />Offline</Badge>;
      default:
        return <Badge variant="default">Unknown</Badge>;
    }
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds.toFixed(1)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds.toFixed(0)}s`;
  };

  return (
    <div className="space-y-lg">
      <div>
        <h2 className="text-2xl font-semibold">Transaction Speed & Reliability</h2>
        <p className="text-text-muted">
          Live confirmation times and success rates across networks
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-lg">
        {L2_CHAINS.map(chain => {
          const metric = metrics.find(m => m.chainId === chain.chainId);
          const previousMetric = previousMetrics.find(m => m.chainId === chain.chainId);
          
          return (
            <MetricCard key={chain.chainId} isLoading={isLoading}>
              <div className="space-y-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ChainLogo 
                      chainName={chain.name} 
                      color={chain.color}
                      size="sm" 
                    />
                    <div>
                      <h3 className="font-semibold">{chain.shortName}</h3>
                      {metric && (
                        <div className={`text-xs font-medium ${getHealthScoreColor(metric.healthScore)}`}>
                          Health: {metric.healthScore}/100
                        </div>
                      )}
                    </div>
                  </div>
                  {metric && getSequencerStatusBadge(metric.sequencerStatus)}
                </div>

                {metric && (
                  <div className="space-y-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <Clock className="w-4 h-4" />
                        <span>Avg Confirmation</span>
                        {getTrendIcon(metric.avgConfirmationTime, previousMetric?.avgConfirmationTime, true)}
                      </div>
                      <span className="font-mono font-semibold">
                        {formatTime(metric.avgConfirmationTime)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Failed Rate</span>
                        {getTrendIcon(metric.failedTxRate, previousMetric?.failedTxRate, true)}
                      </div>
                      <span className="font-mono">
                        {metric.failedTxRate.toFixed(2)}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <Activity className="w-4 h-4" />
                        <span>Block Time</span>
                      </div>
                      <span className="font-mono">
                        {metric.blockTime}s
                      </span>
                    </div>

                    {/* Performance indicator */}
                    <div className="pt-sm border-t border-border/50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-muted">Performance</span>
                        <div className="flex items-center gap-2">
                          {metric.avgConfirmationTime < 5 && (
                            <Badge variant="success" size="sm">Fast</Badge>
                          )}
                          {metric.failedTxRate < 0.5 && (
                            <Badge variant="success" size="sm">Reliable</Badge>
                          )}
                          {metric.healthScore >= 90 && (
                            <Badge variant="success" size="sm">Excellent</Badge>
                          )}
                        </div>
                      </div>
                    </div>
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