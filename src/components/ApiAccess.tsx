import { useState } from 'react';
import { MetricCard } from './ui/MetricCard';
import { Badge } from './ui/Badge';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Code, Copy, Key, Eye, EyeOff, Crown, ExternalLink } from 'lucide-react';

export function ApiAccess() {
  const { subscription, user } = useSubscription();
  const [showApiKey, setShowApiKey] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const apiKey = user ? `l2p_${user.id.slice(-8)}_${Date.now().toString(36)}` : '';
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!user) {
    return (
      <div className="space-y-lg">
        <div>
          <h2 className="text-2xl font-semibold">API Access</h2>
          <p className="text-text-muted">
            Programmatic access to L2Pulse data feeds
          </p>
        </div>
        
        <MetricCard>
          <div className="text-center py-xl">
            <Key className="w-12 h-12 text-text-muted mx-auto mb-md" />
            <h3 className="text-lg font-semibold mb-2">Sign In Required</h3>
            <p className="text-text-muted">
              Please sign in to access API keys and documentation.
            </p>
          </div>
        </MetricCard>
      </div>
    );
  }

  if (subscription === 'free') {
    return (
      <div className="space-y-lg">
        <div>
          <h2 className="text-2xl font-semibold">API Access</h2>
          <p className="text-text-muted">
            Programmatic access to L2Pulse data feeds
          </p>
        </div>
        
        <MetricCard>
          <div className="text-center py-xl">
            <Crown className="w-12 h-12 text-warning mx-auto mb-md" />
            <h3 className="text-lg font-semibold mb-2">Premium Feature</h3>
            <p className="text-text-muted mb-md">
              Upgrade to Premium to access real-time API endpoints, webhooks, and historical data.
            </p>
            <Badge variant="warning">Premium Required</Badge>
          </div>
        </MetricCard>
      </div>
    );
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">API Access</h2>
          <p className="text-text-muted">
            Programmatic access to L2Pulse data feeds
          </p>
        </div>
        <Badge variant="success" className="flex items-center gap-1">
          <Crown className="w-3 h-3" />
          Premium Access
        </Badge>
      </div>

      {/* API Key */}
      <MetricCard>
        <div className="space-y-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">API Key</h3>
            <Badge variant="success" size="sm">Active</Badge>
          </div>
          
          <div className="space-y-sm">
            <label className="block text-sm font-medium">Your API Key</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-surface border border-border rounded px-3 py-2 font-mono text-sm">
                {showApiKey ? apiKey : '••••••••••••••••••••••••••••••••'}
              </div>
              <button
                onClick={() => setShowApiKey(!showApiKey)}
                className="p-2 border border-border rounded hover:bg-surface-hover"
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                onClick={() => copyToClipboard(apiKey)}
                className="p-2 border border-border rounded hover:bg-surface-hover"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            {copied && <p className="text-xs text-success">Copied to clipboard!</p>}
          </div>
          
          <div className="text-xs text-text-muted">
            Keep your API key secure. Don't share it publicly or commit it to version control.
          </div>
        </div>
      </MetricCard>

      {/* API Endpoints */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <MetricCard>
          <div className="space-y-md">
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">Gas Fees API</h3>
            </div>
            
            <div className="space-y-sm text-sm">
              <div className="bg-surface/50 rounded p-3 font-mono text-xs">
                GET /api/v1/gas-fees
              </div>
              <p className="text-text-muted">
                Real-time gas fees across all supported L2 networks with 10-second updates.
              </p>
              
              <div className="flex items-center gap-2">
                <Badge variant="info" size="sm">JSON</Badge>
                <Badge variant="success" size="sm">Real-time</Badge>
              </div>
            </div>
          </div>
        </MetricCard>

        <MetricCard>
          <div className="space-y-md">
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">Transaction Metrics</h3>
            </div>
            
            <div className="space-y-sm text-sm">
              <div className="bg-surface/50 rounded p-3 font-mono text-xs">
                GET /api/v1/tx-metrics
              </div>
              <p className="text-text-muted">
                Live confirmation times, success rates, and health scores for all networks.
              </p>
              
              <div className="flex items-center gap-2">
                <Badge variant="info" size="sm">JSON</Badge>
                <Badge variant="warning" size="sm">5min updates</Badge>
              </div>
            </div>
          </div>
        </MetricCard>

        <MetricCard>
          <div className="space-y-md">
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">TVL Data</h3>
            </div>
            
            <div className="space-y-sm text-sm">
              <div className="bg-surface/50 rounded p-3 font-mono text-xs">
                GET /api/v1/tvl-data
              </div>
              <p className="text-text-muted">
                Total Value Locked and capital flows with historical data up to 90 days.
              </p>
              
              <div className="flex items-center gap-2">
                <Badge variant="info" size="sm">JSON</Badge>
                <Badge variant="warning" size="sm">1min updates</Badge>
              </div>
            </div>
          </div>
        </MetricCard>

        <MetricCard>
          <div className="space-y-md">
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">Protocol Feed</h3>
            </div>
            
            <div className="space-y-sm text-sm">
              <div className="bg-surface/50 rounded p-3 font-mono text-xs">
                GET /api/v1/protocols
              </div>
              <p className="text-text-muted">
                New protocol launches, user metrics, and traction data across all L2s.
              </p>
              
              <div className="flex items-center gap-2">
                <Badge variant="info" size="sm">JSON</Badge>
                <Badge variant="warning" size="sm">2min updates</Badge>
              </div>
            </div>
          </div>
        </MetricCard>
      </div>

      {/* Webhooks */}
      <MetricCard>
        <div className="space-y-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Webhooks</h3>
            <Badge variant="success" size="sm">Premium</Badge>
          </div>
          
          <p className="text-text-muted">
            Set up webhooks to receive real-time notifications when gas fees hit your thresholds 
            or new protocols launch with high traction.
          </p>
          
          <div className="bg-surface/50 rounded p-md">
            <div className="font-mono text-sm mb-2">Example Webhook Payload:</div>
            <pre className="text-xs text-text-muted overflow-x-auto">
{`{
  "event": "gas_alert",
  "chainId": 8453,
  "chainName": "Base",
  "gasPrice": 0.008,
  "threshold": 0.01,
  "timestamp": "2024-02-15T10:30:00Z"
}`}
            </pre>
          </div>
        </div>
      </MetricCard>

      {/* Documentation */}
      <MetricCard>
        <div className="space-y-md">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Documentation & Support</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <a
              href="#"
              className="flex items-center gap-2 p-3 border border-border rounded hover:bg-surface-hover transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <div>
                <div className="font-medium">API Documentation</div>
                <div className="text-xs text-text-muted">Complete API reference</div>
              </div>
            </a>
            
            <a
              href="#"
              className="flex items-center gap-2 p-3 border border-border rounded hover:bg-surface-hover transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <div>
                <div className="font-medium">Code Examples</div>
                <div className="text-xs text-text-muted">JavaScript, Python, Go</div>
              </div>
            </a>
          </div>
          
          <div className="text-sm text-text-muted">
            Rate limits: 1000 requests/hour for Premium users. Need higher limits? 
            <a href="#" className="text-accent hover:text-accent-hover"> Contact us</a>.
          </div>
        </div>
      </MetricCard>
    </div>
  );
}