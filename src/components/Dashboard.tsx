import { GasHeatmap } from './GasHeatmap';
import { TransactionMetrics } from './TransactionMetrics';
import { TVLTracker } from './TVLTracker';
import { ProtocolFeed } from './ProtocolFeed';
import { ApiAccess } from './ApiAccess';

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-2xl">
      <div className="space-y-md">
        <h1 className="text-4xl font-bold tracking-tight">
          Real-time pulse on Ethereum's Layer-2 ecosystem
        </h1>
        <p className="text-xl text-text-muted max-w-3xl">
          Track fees, speed, liquidity, and launches across Arbitrum, Optimism, Base, 
          zkSync, Polygon zkEVM, and Ethereum mainnet in one comprehensive dashboard.
        </p>
      </div>

      <GasHeatmap />
      <TransactionMetrics />
      <TVLTracker />
      <ProtocolFeed />
      <ApiAccess />
    </div>
  );
}