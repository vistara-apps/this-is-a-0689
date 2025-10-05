import { L2Chain } from '../types';

export const L2_CHAINS: L2Chain[] = [
  {
    chainId: 1,
    name: 'Ethereum',
    shortName: 'ETH',
    rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/',
    explorerUrl: 'https://etherscan.io',
    logoUrl: '/logos/ethereum.svg',
    isActive: true,
    color: '#627EEA'
  },
  {
    chainId: 42161,
    name: 'Arbitrum One',
    shortName: 'ARB',
    rpcUrl: 'https://arb-mainnet.g.alchemy.com/v2/',
    explorerUrl: 'https://arbiscan.io',
    logoUrl: '/logos/arbitrum.svg',
    isActive: true,
    color: '#28A0F0'
  },
  {
    chainId: 10,
    name: 'Optimism',
    shortName: 'OP',
    rpcUrl: 'https://opt-mainnet.g.alchemy.com/v2/',
    explorerUrl: 'https://optimistic.etherscan.io',
    logoUrl: '/logos/optimism.svg',
    isActive: true,
    color: '#FF0420'
  },
  {
    chainId: 8453,
    name: 'Base',
    shortName: 'BASE',
    rpcUrl: 'https://base-mainnet.g.alchemy.com/v2/',
    explorerUrl: 'https://basescan.org',
    logoUrl: '/logos/base.svg',
    isActive: true,
    color: '#0052FF'
  },
  {
    chainId: 324,
    name: 'zkSync Era',
    shortName: 'zkSync',
    rpcUrl: 'https://mainnet.era.zksync.io',
    explorerUrl: 'https://explorer.zksync.io',
    logoUrl: '/logos/zksync.svg',
    isActive: true,
    color: '#8C8DFC'
  },
  {
    chainId: 1101,
    name: 'Polygon zkEVM',
    shortName: 'zkEVM',
    rpcUrl: 'https://zkevm-rpc.com',
    explorerUrl: 'https://zkevm.polygonscan.com',
    logoUrl: '/logos/polygon-zkevm.svg',
    isActive: true,
    color: '#8B5CF6'
  }
];