import { GasFeeSnapshot, TransactionMetric, TVLSnapshot, Protocol } from '../types';
import { L2_CHAINS } from '../data/chains';

// Mock gas fee data generator
export function generateMockGasData(): GasFeeSnapshot[] {
  return L2_CHAINS.map(chain => {
    let baseGasPrice: number;
    let status: 'low' | 'medium' | 'high';
    
    // Realistic gas prices per chain
    switch (chain.chainId) {
      case 1: // Ethereum
        baseGasPrice = 15 + Math.random() * 30; // 15-45 gwei
        status = baseGasPrice > 30 ? 'high' : baseGasPrice > 20 ? 'medium' : 'low';
        break;
      case 42161: // Arbitrum
        baseGasPrice = 0.05 + Math.random() * 0.15; // 0.05-0.2 gwei
        status = baseGasPrice > 0.15 ? 'high' : baseGasPrice > 0.1 ? 'medium' : 'low';
        break;
      case 10: // Optimism
        baseGasPrice = 0.001 + Math.random() * 0.01; // 0.001-0.011 gwei
        status = baseGasPrice > 0.008 ? 'high' : baseGasPrice > 0.005 ? 'medium' : 'low';
        break;
      case 8453: // Base
        baseGasPrice = 0.001 + Math.random() * 0.005; // 0.001-0.006 gwei
        status = baseGasPrice > 0.004 ? 'high' : baseGasPrice > 0.003 ? 'medium' : 'low';
        break;
      default:
        baseGasPrice = 0.01 + Math.random() * 0.05; // 0.01-0.06 gwei
        status = baseGasPrice > 0.04 ? 'high' : baseGasPrice > 0.025 ? 'medium' : 'low';
    }

    const ethPriceUSD = 2400; // Mock ETH price
    const gasPriceUSD = (baseGasPrice * ethPriceUSD) / 1e9;

    return {
      chainId: chain.chainId,
      timestamp: new Date(),
      gasPrice: baseGasPrice,
      gasPriceUSD,
      standardTransferCost: baseGasPrice * 21000 * gasPriceUSD,
      swapCost: baseGasPrice * 150000 * gasPriceUSD,
      status
    };
  });
}

// Mock transaction metrics data
export function generateMockTransactionMetrics(): TransactionMetric[] {
  return L2_CHAINS.map(chain => {
    let avgConfirmationTime: number;
    let failedTxRate: number;
    let blockTime: number;
    let sequencerStatus: 'online' | 'degraded' | 'offline';

    switch (chain.chainId) {
      case 1: // Ethereum
        avgConfirmationTime = 60 + Math.random() * 120; // 1-3 minutes
        failedTxRate = 0.5 + Math.random() * 1.5; // 0.5-2%
        blockTime = 12;
        break;
      case 42161: // Arbitrum
        avgConfirmationTime = 1 + Math.random() * 3; // 1-4 seconds
        failedTxRate = 0.1 + Math.random() * 0.3; // 0.1-0.4%
        blockTime = 0.25;
        break;
      case 10: // Optimism
        avgConfirmationTime = 1 + Math.random() * 4; // 1-5 seconds
        failedTxRate = 0.1 + Math.random() * 0.4; // 0.1-0.5%
        blockTime = 2;
        break;
      case 8453: // Base
        avgConfirmationTime = 1 + Math.random() * 2; // 1-3 seconds
        failedTxRate = 0.05 + Math.random() * 0.25; // 0.05-0.3%
        blockTime = 2;
        break;
      default:
        avgConfirmationTime = 2 + Math.random() * 6; // 2-8 seconds
        failedTxRate = 0.2 + Math.random() * 0.8; // 0.2-1%
        blockTime = 1;
    }

    sequencerStatus = Math.random() > 0.95 ? 'degraded' : 'online';
    const healthScore = Math.max(0, 100 - (avgConfirmationTime * 2) - (failedTxRate * 20));

    return {
      chainId: chain.chainId,
      timestamp: new Date(),
      avgConfirmationTime,
      failedTxRate,
      blockTime,
      sequencerStatus,
      healthScore: Math.round(healthScore)
    };
  });
}

// Mock TVL data
export function generateMockTVLData(): TVLSnapshot[] {
  return L2_CHAINS.map(chain => {
    let tvl: number;
    let netFlow24h: number;
    let netFlow7d: number;

    switch (chain.chainId) {
      case 1: // Ethereum
        tvl = 45000000000 + Math.random() * 5000000000; // $45-50B
        netFlow24h = -500000000 + Math.random() * 1000000000; // -$500M to +$500M
        netFlow7d = -2000000000 + Math.random() * 4000000000; // -$2B to +$2B
        break;
      case 42161: // Arbitrum
        tvl = 2500000000 + Math.random() * 500000000; // $2.5-3B
        netFlow24h = -50000000 + Math.random() * 100000000; // -$50M to +$50M
        netFlow7d = -200000000 + Math.random() * 400000000; // -$200M to +$200M
        break;
      case 10: // Optimism
        tvl = 1800000000 + Math.random() * 200000000; // $1.8-2B
        netFlow24h = -30000000 + Math.random() * 60000000; // -$30M to +$30M
        netFlow7d = -150000000 + Math.random() * 300000000; // -$150M to +$150M
        break;
      case 8453: // Base
        tvl = 1200000000 + Math.random() * 300000000; // $1.2-1.5B
        netFlow24h = 50000000 + Math.random() * 100000000; // +$50-150M (growing)
        netFlow7d = 200000000 + Math.random() * 200000000; // +$200-400M
        break;
      default:
        tvl = 500000000 + Math.random() * 500000000; // $500M-1B
        netFlow24h = -25000000 + Math.random() * 50000000; // -$25M to +$25M
        netFlow7d = -100000000 + Math.random() * 200000000; // -$100M to +$100M
    }

    const flowDirection = netFlow24h > 50000000 ? 'inflow' : 
                         netFlow24h < -50000000 ? 'outflow' : 'neutral';

    return {
      chainId: chain.chainId,
      timestamp: new Date(),
      totalValueLocked: tvl,
      netFlow24h,
      netFlow7d,
      flowDirection
    };
  });
}

// Mock protocol data
export function generateMockProtocols(): Protocol[] {
  const protocols: Protocol[] = [
    {
      id: '1',
      chainId: 8453,
      name: 'Aerodrome',
      category: 'DeFi',
      launchDate: new Date('2024-01-15'),
      contractAddress: '0x940181a94A37A83b24a1b3f49f8D7E1A4c63a07C',
      isVerified: true,
      tvl: 125000000,
      users24h: 12500,
      twitterFollowers: 25000,
      discordMembers: 8500,
      website: 'https://aerodrome.finance',
      twitterHandle: '@aerodrome',
      traction: 'viral'
    },
    {
      id: '2',
      chainId: 42161,
      name: 'Camelot DEX',
      category: 'DeFi',
      launchDate: new Date('2024-02-01'),
      contractAddress: '0xc873fEcbd354f5A56E00E710B90EF4201db2448d',
      isVerified: true,
      tvl: 85000000,
      users24h: 8200,
      twitterFollowers: 18000,
      discordMembers: 5200,
      website: 'https://camelot.exchange',
      twitterHandle: '@camelotdex',
      traction: 'growing'
    },
    {
      id: '3',
      chainId: 10,
      name: 'Velodrome V2',
      category: 'DeFi',
      launchDate: new Date('2024-01-20'),
      contractAddress: '0x9c12939390052919aF3155f41Bf4160Fd3666A6e',
      isVerified: true,
      tvl: 95000000,
      users24h: 6800,
      twitterFollowers: 22000,
      discordMembers: 4100,
      website: 'https://velodrome.finance',
      twitterHandle: '@velodromefinance',
      traction: 'growing'
    },
    {
      id: '4',
      chainId: 8453,
      name: 'Frame.wtf',
      category: 'Social',
      launchDate: new Date('2024-02-10'),
      contractAddress: '0x1234567890123456789012345678901234567890',
      isVerified: true,
      tvl: 2500000,
      users24h: 15000,
      twitterFollowers: 35000,
      discordMembers: 12000,
      website: 'https://frame.wtf',
      twitterHandle: '@framewtf',
      traction: 'viral'
    },
    {
      id: '5',
      chainId: 324,
      name: 'zkSync Bridge',
      category: 'Infrastructure',
      launchDate: new Date('2024-01-01'),
      contractAddress: '0x32400084C286CF3E17e7B677ea9583e60a000324',
      isVerified: true,
      users24h: 4200,
      twitterFollowers: 15000,
      discordMembers: 2800,
      website: 'https://bridge.zksync.io',
      traction: 'growing'
    },
    {
      id: '6',
      chainId: 8453,
      name: 'BasePaint',
      category: 'NFT',
      launchDate: new Date('2024-02-15'),
      contractAddress: '0xba5e05cb26b78eda3a2f8e3b3814726305dcac83',
      isVerified: true,
      tvl: 5200000,
      users24h: 8900,
      twitterFollowers: 42000,
      discordMembers: 15000,
      website: 'https://basepaint.xyz',
      twitterHandle: '@BasePaint',
      traction: 'viral'
    },
    {
      id: '7',
      chainId: 42161,
      name: 'Treasure DAO',
      category: 'Gaming',
      launchDate: new Date('2024-01-30'),
      contractAddress: '0x539bde0d7dbd336b79148aa742883198bbf60342',
      isVerified: true,
      tvl: 18000000,
      users24h: 5600,
      twitterFollowers: 78000,
      discordMembers: 25000,
      website: 'https://treasure.lol',
      twitterHandle: '@Treasure_DAO',
      traction: 'growing'
    },
    {
      id: '8',
      chainId: 10,
      name: 'Quix NFT',
      category: 'NFT',
      launchDate: new Date('2024-02-05'),
      contractAddress: '0x998ef16ea4111094eb5ee72fc094e46506d75a87',
      isVerified: true,
      users24h: 3200,
      twitterFollowers: 12000,
      discordMembers: 4500,
      website: 'https://quixnft.com',
      twitterHandle: '@quixnft',
      traction: 'stealth'
    },
    {
      id: '9',
      chainId: 8453,
      name: 'Coinbase Wallet',
      category: 'Infrastructure',
      launchDate: new Date('2024-01-10'),
      contractAddress: '0x0000000000000000000000000000000000000000',
      isVerified: true,
      users24h: 28000,
      twitterFollowers: 150000,
      discordMembers: 8000,
      website: 'https://wallet.coinbase.com',
      twitterHandle: '@CoinbaseWallet',
      traction: 'viral'
    },
    {
      id: '10',
      chainId: 1101,
      name: 'QuickSwap',
      category: 'DeFi',
      launchDate: new Date('2024-02-12'),
      contractAddress: '0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff',
      isVerified: true,
      tvl: 12000000,
      users24h: 2800,
      twitterFollowers: 28000,
      discordMembers: 6200,
      website: 'https://quickswap.exchange',
      twitterHandle: '@QuickswapDEX',
      traction: 'growing'
    }
  ];

  return protocols;
}

// Service functions to simulate API calls
export const mockDataService = {
  getGasFees: (): Promise<GasFeeSnapshot[]> => {
    return new Promise(resolve => {
      setTimeout(() => resolve(generateMockGasData()), 100);
    });
  },

  getTransactionMetrics: (): Promise<TransactionMetric[]> => {
    return new Promise(resolve => {
      setTimeout(() => resolve(generateMockTransactionMetrics()), 150);
    });
  },

  getTVLData: (): Promise<TVLSnapshot[]> => {
    return new Promise(resolve => {
      setTimeout(() => resolve(generateMockTVLData()), 200);
    });
  },

  getProtocols: (): Promise<Protocol[]> => {
    return new Promise(resolve => {
      setTimeout(() => resolve(generateMockProtocols()), 100);
    });
  }
};