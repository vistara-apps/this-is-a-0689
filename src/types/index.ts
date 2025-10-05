export interface L2Chain {
  chainId: number;
  name: string;
  shortName: string;
  rpcUrl: string;
  explorerUrl: string;
  logoUrl: string;
  isActive: boolean;
  color: string;
}

export interface GasFeeSnapshot {
  chainId: number;
  timestamp: Date;
  gasPrice: number; // in gwei
  gasPriceUSD: number;
  standardTransferCost: number;
  swapCost: number;
  status: 'low' | 'medium' | 'high';
}

export interface TransactionMetric {
  chainId: number;
  timestamp: Date;
  avgConfirmationTime: number; // in seconds
  failedTxRate: number; // percentage
  blockTime: number; // in seconds
  sequencerStatus: 'online' | 'degraded' | 'offline';
  healthScore: number; // 0-100
}

export interface TVLSnapshot {
  chainId: number;
  timestamp: Date;
  totalValueLocked: number; // in USD
  netFlow24h: number; // in USD
  netFlow7d: number; // in USD
  flowDirection: 'inflow' | 'outflow' | 'neutral';
}

export interface Protocol {
  id: string;
  chainId: number;
  name: string;
  category: 'DeFi' | 'NFT' | 'Gaming' | 'Social' | 'Infrastructure';
  launchDate: Date;
  contractAddress: string;
  isVerified: boolean;
  tvl?: number;
  users24h: number;
  twitterFollowers: number;
  discordMembers: number;
  website: string;
  twitterHandle?: string;
  traction: 'stealth' | 'growing' | 'viral';
}

export interface User {
  id: string;
  email: string;
  tier: 'free' | 'premium';
  createdAt: Date;
}

export interface Alert {
  id: string;
  userId: string;
  chainId: number;
  alertType: 'gasFee' | 'txSpeed' | 'tvlChange' | 'newProtocol';
  threshold: Record<string, any>;
  isActive: boolean;
  webhookUrl?: string;
}

export type UserSubscription = 'free' | 'premium';