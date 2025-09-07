import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowUpRight, ArrowDownLeft, RefreshCw, Calendar, Filter } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/format';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'transfer' | 'received';
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  description: string;
  reference?: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'deposit',
    amount: 500.00,
    currency: 'USD',
    status: 'completed',
    date: '2024-03-15T10:30:00Z',
    description: 'Card deposit',
    reference: 'DEP_001'
  },
  {
    id: '2',
    type: 'transfer',
    amount: 150.00,
    currency: 'USD',
    status: 'completed',
    date: '2024-03-14T16:45:00Z',
    description: 'Transfer to john@example.com',
    reference: 'TXN_002'
  },
  {
    id: '3',
    type: 'received',
    amount: 75.50,
    currency: 'USD',
    status: 'completed',
    date: '2024-03-13T09:15:00Z',
    description: 'Received from sarah@example.com',
    reference: 'TXN_003'
  },
  {
    id: '4',
    type: 'withdraw',
    amount: 200.00,
    currency: 'USD',
    status: 'pending',
    date: '2024-03-12T14:20:00Z',
    description: 'Bank withdrawal',
    reference: 'WTH_004'
  },
];

const TransactionIcon = ({ type }: { type: Transaction['type'] }) => {
  switch (type) {
    case 'deposit':
      return <ArrowDownLeft className="text-success" size={20} />;
    case 'withdraw':
      return <ArrowUpRight className="text-destructive" size={20} />;
    case 'transfer':
      return <ArrowUpRight className="text-warning" size={20} />;
    case 'received':
      return <ArrowDownLeft className="text-success" size={20} />;
    default:
      return <RefreshCw size={20} />;
  }
};

const StatusBadge = ({ status }: { status: Transaction['status'] }) => {
  const variants = {
    completed: 'default',
    pending: 'secondary',
    failed: 'destructive',
  } as const;

  return (
    <Badge variant={variants[status]} className="capitalize">
      {status}
    </Badge>
  );
};

export default function History() {
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const filteredTransactions = mockTransactions.filter(transaction => {
    if (selectedType !== 'all' && transaction.type !== selectedType) {
      return false;
    }
    
    if (selectedPeriod !== 'all') {
      const transactionDate = new Date(transaction.date);
      const now = new Date();
      
      switch (selectedPeriod) {
        case 'today':
          return transactionDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return transactionDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return transactionDate >= monthAgo;
        default:
          return true;
      }
    }
    
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 pt-6 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">Transaction History</h1>
          <p className="text-muted-foreground">Track all your financial activities</p>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6 shadow-elevated">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <Calendar size={16} className="mr-2" />
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">Last 7 days</SelectItem>
                  <SelectItem value="month">Last 30 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <Filter size={16} className="mr-2" />
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  <SelectItem value="deposit">Deposits</SelectItem>
                  <SelectItem value="withdraw">Withdrawals</SelectItem>
                  <SelectItem value="transfer">Transfers</SelectItem>
                  <SelectItem value="received">Received</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Transaction Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <Card className="p-4 text-center shadow-elevated">
            <div className="text-2xl font-bold text-success">{mockTransactions.filter(t => t.type === 'deposit').length}</div>
            <div className="text-sm text-muted-foreground">Deposits</div>
          </Card>
          <Card className="p-4 text-center shadow-elevated">
            <div className="text-2xl font-bold text-destructive">{mockTransactions.filter(t => t.type === 'withdraw').length}</div>
            <div className="text-sm text-muted-foreground">Withdrawals</div>
          </Card>
          <Card className="p-4 text-center shadow-elevated">
            <div className="text-2xl font-bold text-warning">{mockTransactions.filter(t => t.type === 'transfer').length}</div>
            <div className="text-sm text-muted-foreground">Transfers</div>
          </Card>
          <Card className="p-4 text-center shadow-elevated">
            <div className="text-2xl font-bold text-success">{mockTransactions.filter(t => t.type === 'received').length}</div>
            <div className="text-sm text-muted-foreground">Received</div>
          </Card>
        </div>

        {/* Transactions List */}
        <Card className="shadow-elevated">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold text-foreground">
              Recent Transactions ({filteredTransactions.length})
            </h2>
          </div>
          
          <div className="divide-y divide-border">
            {filteredTransactions.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <RefreshCw size={24} className="text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No transactions found for the selected filters</p>
              </div>
            ) : (
              filteredTransactions.map((transaction) => (
                <div key={transaction.id} className="p-4 hover:bg-accent transition-smooth">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                        <TransactionIcon type={transaction.type} />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{transaction.description}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(transaction.date)} • {transaction.reference}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`font-semibold ${
                        transaction.type === 'deposit' || transaction.type === 'received' 
                          ? 'text-success' 
                          : 'text-foreground'
                      }`}>
                        {transaction.type === 'deposit' || transaction.type === 'received' ? '+' : '-'}
                        {formatCurrency(transaction.amount, transaction.currency)}
                      </div>
                      <div className="mt-1">
                        <StatusBadge status={transaction.status} />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Load More */}
        {filteredTransactions.length > 0 && (
          <div className="text-center mt-6">
            <Button variant="outline" size="lg">
              Load More Transactions
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}