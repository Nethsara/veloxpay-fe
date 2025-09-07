import { AppHeader } from '@/components/layout/AppHeader';
import { CardCarousel } from '@/components/mobile/CardCarousel';
import { MobileBalanceCard } from '@/components/mobile/MobileBalanceCard';
import { MobileQuickActions } from '@/components/mobile/MobileQuickActions';
import { MobileTransactionList } from '@/components/mobile/MobileTransactionList';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Plus, Zap, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data
const recentTransactions = [
  {
    id: 'tx_1234567890abcdef',
    type: 'deposit' as const,
    amount: 500.00,
    status: 'completed' as const,
    timestamp: new Date().toISOString(),
    reference: 'Bank deposit',
  },
  {
    id: 'tx_0987654321fedcba',
    type: 'transfer_sent' as const,
    amount: 150.50,
    status: 'completed' as const,
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    recipient: '7xKXtg2CW3UuvBbWRGt8HVqZCJJKPm7LKzGGrBF3g5kL',
    reference: 'Coffee payment',
  },
  {
    id: 'tx_abcdef1234567890',
    type: 'transfer_received' as const,
    amount: 75.25,
    status: 'completed' as const,
    timestamp: new Date(Date.now() - 172800000).toISOString(),
    sender: 'BQWWFhzBdw2vKKBUX4sKDgCAJKJMySLYAzLQc3Jwy',
    reference: 'Freelance payment',
  },
  {
    id: 'tx_withdraw123456',
    type: 'withdraw' as const,
    amount: 200.00,
    status: 'pending' as const,
    timestamp: new Date(Date.now() - 259200000).toISOString(),
    reference: 'ATM withdrawal',
  },
];

export default function Dashboard() {
  // Balance cards for the carousel
  const balanceCards = [
    <MobileBalanceCard
      key="main"
      usdBalance={2450.25}
      usdcBalance={2450.25}
      change24h={2.34}
      variant="primary"
    />,
    <MobileBalanceCard
      key="savings"
      usdBalance={1235.75}
      usdcBalance={1235.75}
      change24h={1.8}
      variant="dark"
    />,
    <MobileBalanceCard
      key="crypto"
      usdBalance={875.50}
      usdcBalance={875.50}
      change24h={-0.5}
      variant="crypto"
    />,
  ];

  return (
    <div className="min-h-screen bg-background pb-24 overflow-hidden">
      <AppHeader showBalance />
      
      <div className="px-6 py-4 space-y-8">
        {/* Balance Cards Carousel */}
        <div className="px-2">
          <CardCarousel 
            showDots={true} 
            autoSlide={false}
            className="mb-2"
          >
            {balanceCards}
          </CardCarousel>
        </div>

        {/* Quick Actions */}
        <MobileQuickActions />

        {/* Insights & Offers */}
        <div className="grid grid-cols-1 gap-4">
          {/* Spending Insights */}
          <Card className="p-6 shadow-elevated rounded-3xl border-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-blue-500/10">
                <TrendingUp size={24} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">Spending Insights</h4>
                <p className="text-sm text-muted-foreground">You've saved 12% this month!</p>
              </div>
              <Button variant="ghost" size="sm" className="rounded-xl">
                View
              </Button>
            </div>
          </Card>

          {/* Special Offer */}
          <Card className="p-6 shadow-elevated rounded-3xl border-0 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-green-500/10">
                <Gift size={24} className="text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">Special Offer</h4>
                <p className="text-sm text-muted-foreground">Earn 5% cashback on groceries</p>
              </div>
              <Button variant="primary" size="sm" className="rounded-xl">
                Claim
              </Button>
            </div>
          </Card>
        </div>

        {/* Market Overview */}
        <Card className="p-6 shadow-elevated rounded-3xl border-0">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">Market Overview</h3>
            <Button variant="ghost" size="sm" className="text-muted-foreground rounded-xl">
              <TrendingUp size={16} className="mr-2" />
              View All
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-6 bg-muted/30 rounded-2xl">
              <p className="text-sm text-muted-foreground mb-2">USDC Price</p>
              <p className="text-2xl font-bold text-foreground mb-2">$1.0001</p>
              <p className="text-sm text-green-600 font-semibold">+0.01%</p>
            </div>
            <div className="text-center p-6 bg-muted/30 rounded-2xl">
              <p className="text-sm text-muted-foreground mb-2">SOL Price</p>
              <p className="text-2xl font-bold text-foreground mb-2">$142.35</p>
              <p className="text-sm text-green-600 font-semibold">+5.23%</p>
            </div>
          </div>
        </Card>

        {/* Recent Transactions */}
        <MobileTransactionList 
          transactions={recentTransactions}
          title="Recent Activity"
          showSearch={false}
          showFilters={false}
          limit={5}
        />

        {/* View All Transactions Button */}
        <div className="px-4">
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full rounded-2xl" 
            asChild
          >
            <Link to="/history">
              View All Transactions
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}