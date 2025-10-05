import { useState } from 'react';
import { Badge } from './ui/Badge';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Zap, Crown, Loader, User, LogOut, Mail } from 'lucide-react';

export function Header() {
  const { subscription, user, upgradeSubscription, isLoading, signIn, signOut } = useSubscription();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [email, setEmail] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setAuthLoading(true);
    try {
      await signIn(email);
      setShowAuthModal(false);
      setEmail('');
    } catch (error) {
      console.error('Sign in failed:', error);
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">L2Pulse</h1>
            </div>
            <Badge variant="info" size="sm">
              Real-time Layer-2 Dashboard
            </Badge>
          </div>

          <div className="flex items-center gap-md">
            {user ? (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                
                {subscription === 'free' ? (
                  <button
                    onClick={upgradeSubscription}
                    disabled={isLoading}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    {isLoading ? (
                      <Loader className="w-4 h-4 animate-spin" />
                    ) : (
                      <Crown className="w-4 h-4" />
                    )}
                    {isLoading ? 'Upgrading...' : 'Upgrade to Premium'}
                  </button>
                ) : (
                  <Badge variant="success" className="flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    Premium Active
                  </Badge>
                )}
                
                <button
                  onClick={signOut}
                  className="flex items-center gap-1 text-text-muted hover:text-text px-2 py-1 rounded"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <User className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface border border-border rounded-lg p-lg max-w-md w-full mx-md">
            <h3 className="text-lg font-semibold mb-md">Sign In to L2Pulse</h3>
            <p className="text-text-muted mb-md">
              Create an account to set up gas alerts, track protocols, and access premium features.
            </p>
            
            <form onSubmit={handleSignIn} className="space-y-md">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-surface border border-border rounded pl-10 pr-3 py-2"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>
              
              <div className="flex gap-2 pt-md">
                <button
                  type="submit"
                  disabled={authLoading || !email}
                  className="flex-1 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white px-4 py-2 rounded font-medium flex items-center justify-center gap-2"
                >
                  {authLoading ? (
                    <Loader className="w-4 h-4 animate-spin" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                  {authLoading ? 'Signing In...' : 'Sign In'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="px-4 py-2 border border-border rounded hover:bg-surface-hover"
                >
                  Cancel
                </button>
              </div>
            </form>
            
            <div className="mt-md pt-md border-t border-border/50">
              <p className="text-xs text-text-muted">
                By signing in, you agree to receive notifications and updates about L2 gas fees and protocol launches.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}