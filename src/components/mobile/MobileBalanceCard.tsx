import { Eye, EyeOff, TrendingUp, Wallet, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatCurrency, formatUSDC } from '@/lib/format';

interface MobileBalanceCardProps {
  usdBalance: number;
  usdcBalance: number;
  change24h?: number;
  isLoading?: boolean;
  variant?: 'primary' | 'dark' | 'crypto';
}

export function MobileBalanceCard({ 
  usdBalance, 
  usdcBalance, 
  change24h = 0,
  isLoading = false,
  variant = 'primary' 
}: MobileBalanceCardProps) {
  const [isHidden, setIsHidden] = useState(false);

  const getCardStyles = () => {
    switch (variant) {
      case 'dark':
        return "bg-foreground text-background border-0";
      case 'crypto':
        return "bg-gradient-to-br from-purple-600 to-blue-600 text-white border-0";
      default:
        return "bg-primary text-primary-foreground border-0";
    }
  };

  const getIcon = () => {
    switch (variant) {
      case 'dark':
        return <CreditCard size={24} className="text-background/70" />;
      case 'crypto':
        return <Wallet size={24} className="text-white/70" />;
      default:
        return <Wallet size={24} className="text-primary-foreground/70" />;
    }
  };

  if (isLoading) {
    return (
      <Card className={`p-8 shadow-elevated rounded-3xl ${getCardStyles()}`}>
        <div className="animate-pulse">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 bg-current opacity-20 rounded"></div>
            <div className="h-4 bg-current opacity-20 rounded w-24"></div>
          </div>
          <div className="h-12 bg-current opacity-20 rounded w-48 mb-8"></div>
          <div className="space-y-3">
            <div className="h-4 bg-current opacity-20 rounded w-32"></div>
            <div className="h-6 bg-current opacity-20 rounded w-40"></div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`p-8 shadow-elevated rounded-3xl ${getCardStyles()} min-h-[200px] relative overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-current"></div>
        <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-current"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {getIcon()}
            <span className="text-sm font-medium opacity-80">
              {variant === 'crypto' ? 'Crypto Wallet' : variant === 'dark' ? 'Main Account' : 'Total Balance'}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            {change24h !== 0 && (
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                change24h > 0 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                <TrendingUp size={12} className={change24h < 0 ? 'rotate-180' : ''} />
                {change24h > 0 ? '+' : ''}{change24h.toFixed(2)}%
              </div>
            )}
            
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setIsHidden(!isHidden)}
              className="opacity-70 hover:opacity-100 rounded-full"
            >
              {isHidden ? <Eye size={16} /> : <EyeOff size={16} />}
            </Button>
          </div>
        </div>

        {/* Balance Display */}
        <div className="mb-8">
          <div className="text-5xl font-bold mb-2 tracking-tight">
            {isHidden ? '••••••' : formatCurrency(usdBalance)}
          </div>
          <div className="text-sm opacity-70">
            Available Balance
          </div>
        </div>

        {/* Bottom Info */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs opacity-70 mb-1">USDC Balance</div>
            <div className="text-lg font-semibold">
              {isHidden ? '••••••' : `${formatUSDC(usdcBalance)}`}
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-xs opacity-70 mb-1">Account Type</div>
            <div className="text-sm font-medium">
              {variant === 'crypto' ? 'Premium' : variant === 'dark' ? 'Black Card' : 'Standard'}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}