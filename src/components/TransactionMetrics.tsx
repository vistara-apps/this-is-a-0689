import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { TransactionMetric } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { Clock, AlertTriangle, Activity, CheckCircle, TrendingUp, TrendingDown, Zap } from 'lucide-react';

export function TransactionMetrics() {
  const [metrics, setMetrics] = useState<TransactionMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await mockDataService.getTransactionMetrics();
      setMetrics(data);
      setIsLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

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

  // Calculate averages for comparison
  const avgConfirmationTime = metrics.length > 0 
    ? metrics.reduce((sum, m) => sum + m.avgConfirmationTime, 0) / metrics.length 
    : 0;
  const avgHealthScore = metrics.length > 0 
    ? metrics.reduce((sum, m) => sum + m.healthScore, 0) / metrics.length 
    : 0;

  // Helper functions for future use
  // const getFastestChain = () => {
  //   if (metrics.length === 0) return null;
  //   return metrics.reduce((fastest, current) => 
  //     current.avgConfirmationTime < fastest.avgConfirmationTime ? current : fastest
  //   );
  // };

  // const getMostReliableChain = () => {
  //   if (metrics.length === 0) return null;
  //   return metrics.reduce((reliable, current) => 
  //     current.healthScore > reliable.healthScore ? current : reliable
  //   );
  // };

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Transaction Speed & Reliability</h2>
          <p className="text-text-muted">
            Live confirmation times and success rates across networks
          </p>
        </div>
        
        <div className="flex gap-md">
          <div className="text-center">
            <div className="text-sm text-text-muted">Network Average</div>
            <div className="font-semibold">{formatTime(avgConfirmationTime)}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-text-muted">Health Score</div>
            <div className={`font-semibold ${getHealthScoreColor(avgHealthScore)}`}>
              {Math.round(avgHealthScore)}/100
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-lg">
        {L2_CHAINS.map(chain => {
          const metric = metrics.find(m => m.chainId === chain.chainId);
          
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
                    <h3 className="font-semibold">{chain.shortName}</h3>
                  </div>
                  {metric && getSequencerStatusBadge(metric.sequencerStatus)}
                </div>

                {metric && (
                  <div className="space-y-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <Clock className="w-4 h-4" />
                        <span>Avg Confirmation</span>
                      </div>
                      <span className="font-mono font-semibold">
                        {formatTime(metric.avgConfirmationTime)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Failed Rate</span>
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

                    <div className="pt-sm border-t border-border/50 space-y-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-muted">Health Score</span>
                        <span className={`font-semibold text-lg ${getHealthScoreColor(metric.healthScore)}`}>
                          {metric.healthScore}/100
                        </span>
                      </div>

                      {/* Performance indicators */}
                      <div className="flex items-center gap-2 text-xs">
                        {metric.avgConfirmationTime < avgConfirmationTime && (
                          <Badge variant="success" size="sm">
                            <Zap className="w-3 h-3 mr-1" />
                            Fast
                          </Badge>
                        )}
                        {metric.healthScore > avgHealthScore && (
                          <Badge variant="success" size="sm">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Reliable
                          </Badge>
                        )}
                        {metric.failedTxRate < 0.2 && (
                          <Badge variant="info" size="sm">
                            Low Fails
                          </Badge>
                        )}
                      </div>

                      {/* Comparison with network average */}
                      <div className="text-xs text-text-muted">
                        {metric.avgConfirmationTime < avgConfirmationTime ? (
                          <span className="flex items-center gap-1 text-success">
                            <TrendingUp className="w-3 h-3" />
                            {((avgConfirmationTime - metric.avgConfirmationTime) / avgConfirmationTime * 100).toFixed(0)}% faster than average
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-warning">
                            <TrendingDown className="w-3 h-3" />
                            {((metric.avgConfirmationTime - avgConfirmationTime) / avgConfirmationTime * 100).toFixed(0)}% slower than average
                          </span>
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
    </div>
  );
}