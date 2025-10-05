import { GasHeatmap } from './GasHeatmap';
import { TransactionMetrics } from './TransactionMetrics';
import { TVLTracker } from './TVLTracker';
import { ProtocolFeed } from './ProtocolFeed';
import { PremiumFeatures } from './PremiumFeatures';

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-12 lg:space-y-16">
      <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          Real-time pulse on Ethereum's Layer-2 ecosystem
        </h1>
        <p className="text-lg sm:text-xl text-text-muted max-w-4xl mx-auto sm:mx-0">
          Track fees, speed, liquidity, and launches across Arbitrum, Optimism, Base, 
          zkSync, Polygon zkEVM, and Ethereum mainnet in one comprehensive dashboard.
        </p>
      </div>

      <PremiumFeatures />
      <GasHeatmap />
      <TransactionMetrics />
      <TVLTracker />
      <ProtocolFeed />
    </div>
  );
}