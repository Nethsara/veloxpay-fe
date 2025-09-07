import { Eye, EyeOff, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { Button } from './button';
import { Card } from './card';
import { formatCurrency, formatUSDC } from '@/lib/format';

interface BalanceCardProps {
  usdBalance: number;
  usdcBalance: number;
  change24h?: number;
  isLoading?: boolean;
}

export function BalanceCard({ 
  usdBalance, 
  usdcBalance, 
  change24h = 0,
  isLoading = false 
}: BalanceCardProps) {
  const [isHidden, setIsHidden] = useState(false);

  if (isLoading) {
    return (
      <Card className="p-8 bg-foreground text-background shadow-elevated border-0 rounded-3xl">
        <div className="animate-pulse">
          <div className="h-4 bg-background/20 rounded w-20 mb-3"></div>
          <div className="h-10 bg-background/20 rounded w-40 mb-6"></div>
          <div className="h-4 bg-background/20 rounded w-28"></div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 bg-foreground text-background shadow-elevated border-0 rounded-3xl">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-background/70 text-sm font-medium mb-2">
            Total Balance
          </p>
          <div className="flex items-center gap-3">
            <h2 className="text-4xl font-bold tracking-tight">
              {isHidden ? '••••••' : formatCurrency(usdBalance)}
            </h2>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setIsHidden(!isHidden)}
              className="text-background/70 hover:text-background hover:bg-background/10 rounded-xl"
            >
              {isHidden ? <Eye size={18} /> : <EyeOff size={18} />}
            </Button>
          </div>
        </div>
        
        {change24h !== 0 && (
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl ${
            change24h > 0 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-destructive text-destructive-foreground'
          }`}>
            <TrendingUp size={14} className={change24h < 0 ? 'rotate-180' : ''} />
            <span className="text-sm font-semibold">
              {change24h > 0 ? '+' : ''}{change24h.toFixed(2)}%
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-background/70">
        <span className="text-sm">USDC Balance</span>
        <span className="text-sm font-semibold">
          {isHidden ? '••••••' : `${formatUSDC(usdcBalance)} USDC`}
        </span>
      </div>
    </Card>
  );
}