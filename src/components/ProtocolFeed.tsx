import { useState, useEffect } from 'react';
import { ChainLogo } from './ui/ChainLogo';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { Protocol } from '../types';
import { L2_CHAINS } from '../data/chains';
import { mockDataService } from '../services/mockData';
import { formatCurrency, formatNumber } from '../utils/format';
import { useSubscription } from '../contexts/SubscriptionContext';
import { 
  ExternalLink, 
  Twitter, 
  Users, 
  DollarSign, 
  Calendar,
  Shield,
  Filter
} from 'lucide-react';

export function ProtocolFeed() {
  const [protocols, setProtocols] = useState<Protocol[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedChain, setSelectedChain] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTraction, setSelectedTraction] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'users' | 'tvl'>('recent');
  const [showOnlyNew, setShowOnlyNew] = useState(false);
  const { subscription } = useSubscription();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await mockDataService.getProtocols();
      setProtocols(data);
      setIsLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 120000); // Update every 2 minutes
    return () => clearInterval(interval);
  }, []);

  const filteredAndSortedProtocols = protocols
    .filter(protocol => {
      if (selectedChain !== 'all' && protocol.chainId !== selectedChain) return false;
      if (selectedCategory !== 'all' && protocol.category !== selectedCategory) return false;
      if (selectedTraction !== 'all' && protocol.traction !== selectedTraction) return false;
      if (showOnlyNew && getDaysAgo(protocol.launchDate) > 7) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'users':
          return b.users24h - a.users24h;
        case 'tvl':
          return (b.tvl || 0) - (a.tvl || 0);
        case 'recent':
        default:
          const tractionScore = { viral: 3, growing: 2, stealth: 1 };
          const aScore = tractionScore[a.traction] || 0;
          const bScore = tractionScore[b.traction] || 0;
          if (aScore !== bScore) return bScore - aScore;
          return new Date(b.launchDate).getTime() - new Date(a.launchDate).getTime();
      }
    });

  const getTractionBadge = (traction: string) => {
    switch (traction) {
      case 'viral':
        return <Badge variant="error">🔥 Viral</Badge>;
      case 'growing':
        return <Badge variant="warning">📈 Growing</Badge>;
      case 'stealth':
        return <Badge variant="info">👀 Stealth</Badge>;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'DeFi': return '💰';
      case 'NFT': return '🖼️';
      case 'Gaming': return '🎮';
      case 'Social': return '👥';
      case 'Infrastructure': return '🏗️';
      default: return '📱';
    }
  };

  const getDaysAgo = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-lg">
      <div>
        <h2 className="text-2xl font-semibold">New Protocol Launch Feed</h2>
        <p className="text-text-muted">
          Discover trending protocols and new launches across Layer-2 networks
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-md items-center p-md bg-surface/50 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium">Filters:</span>
          </div>

          <select 
            value={selectedChain} 
            onChange={(e) => setSelectedChain(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-surface border border-border rounded px-3 py-1 text-sm"
          >
            <option value="all">All Chains</option>
            {L2_CHAINS.map(chain => (
              <option key={chain.chainId} value={chain.chainId}>
                {chain.shortName}
              </option>
            ))}
          </select>

          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-surface border border-border rounded px-3 py-1 text-sm"
          >
            <option value="all">All Categories</option>
            <option value="DeFi">DeFi</option>
            <option value="NFT">NFT</option>
            <option value="Gaming">Gaming</option>
            <option value="Social">Social</option>
            <option value="Infrastructure">Infrastructure</option>
          </select>

          <select 
            value={selectedTraction} 
            onChange={(e) => setSelectedTraction(e.target.value)}
            className="bg-surface border border-border rounded px-3 py-1 text-sm"
          >
            <option value="all">All Traction</option>
            <option value="viral">Viral</option>
            <option value="growing">Growing</option>
            <option value="stealth">Stealth</option>
          </select>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showOnlyNew}
              onChange={(e) => setShowOnlyNew(e.target.checked)}
              className="rounded"
            />
            New (7 days)
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Sort by:</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'users' | 'tvl')}
              className="bg-surface border border-border rounded px-3 py-1 text-sm"
            >
              <option value="recent">Recent & Trending</option>
              <option value="users">24h Users</option>
              <option value="tvl">TVL</option>
            </select>
          </div>
          <div className="text-sm text-text-muted">
            {filteredAndSortedProtocols.length} protocols found
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <MetricCard key={i} isLoading={true}><div /></MetricCard>
          ))
        ) : (
          filteredAndSortedProtocols.map(protocol => {
            const chain = L2_CHAINS.find(c => c.chainId === protocol.chainId);
            if (!chain) return null;

            const daysAgo = getDaysAgo(protocol.launchDate);
            const isNew = daysAgo <= 7;

            return (
              <MetricCard key={protocol.id} className="hover:scale-[1.02]">
                <div className="space-y-md">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">
                        {getCategoryIcon(protocol.category)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{protocol.name}</h3>
                          {protocol.isVerified && (
                            <Shield className="w-4 h-4 text-success" />
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <ChainLogo 
                            chainName={chain.name} 
                            color={chain.color}
                            size="sm" 
                          />
                          <span className="text-sm text-text-muted">{chain.shortName}</span>
                          <Badge variant="default" size="sm">
                            {protocol.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    {getTractionBadge(protocol.traction)}
                  </div>

                  <div className="grid grid-cols-2 gap-md text-sm">
                    <div>
                      <div className="flex items-center gap-1 text-text-muted mb-1">
                        <Calendar className="w-3 h-3" />
                        <span>Launched</span>
                      </div>
                      <span className="font-medium">
                        {isNew ? `${daysAgo} days ago` : protocol.launchDate.toLocaleDateString()}
                      </span>
                      {isNew && <Badge variant="warning" size="sm" className="ml-1">New!</Badge>}
                    </div>

                    <div>
                      <div className="flex items-center gap-1 text-text-muted mb-1">
                        <Users className="w-3 h-3" />
                        <span>24h Users</span>
                      </div>
                      <span className="font-medium">
                        {formatNumber(protocol.users24h)}
                      </span>
                    </div>

                    {protocol.tvl && (
                      <div>
                        <div className="flex items-center gap-1 text-text-muted mb-1">
                          <DollarSign className="w-3 h-3" />
                          <span>TVL</span>
                        </div>
                        <span className="font-medium">
                          {formatCurrency(protocol.tvl)}
                        </span>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-1 text-text-muted mb-1">
                        <Twitter className="w-3 h-3" />
                        <span>Followers</span>
                      </div>
                      <span className="font-medium">
                        {formatNumber(protocol.twitterFollowers)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-md pt-sm border-t border-border/50">
                    <a
                      href={protocol.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-accent hover:text-accent-hover transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Website
                    </a>
                    {protocol.twitterHandle && (
                      <a
                        href={`https://twitter.com/${protocol.twitterHandle.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-accent hover:text-accent-hover transition-colors"
                      >
                        <Twitter className="w-3 h-3" />
                        Twitter
                      </a>
                    )}
                    {subscription === 'premium' && (
                      <button className="flex items-center gap-1 text-sm text-primary hover:text-primary-hover transition-colors">
                        + Track
                      </button>
                    )}
                  </div>
                </div>
              </MetricCard>
            );
          })
        )}
      </div>

      {filteredAndSortedProtocols.length === 0 && !isLoading && (
        <div className="text-center py-xl">
          <p className="text-text-muted">No protocols found matching your filters.</p>
        </div>
      )}
    </div>
  );
}