import { useState } from 'react';
import { Search, Filter, Calendar, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { TransactionItem } from '@/components/ui/transaction-item';
import { cn } from '@/lib/utils';

interface Transaction {
  id: string;
  type: 'deposit' | 'transfer_sent' | 'transfer_received' | 'withdraw';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  timestamp: string;
  reference?: string;
  recipient?: string;
  sender?: string;
}

interface MobileTransactionListProps {
  transactions: Transaction[];
  title?: string;
  showSearch?: boolean;
  showFilters?: boolean;
  limit?: number;
}

export function MobileTransactionList({ 
  transactions, 
  title = "Recent Transactions", 
  showSearch = false,
  showFilters = false,
  limit 
}: MobileTransactionListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'sent' | 'received' | 'deposits'>('all');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const filters = [
    { key: 'all', label: 'All', count: transactions.length },
    { key: 'sent', label: 'Sent', count: transactions.filter(t => t.type === 'transfer_sent').length },
    { key: 'received', label: 'Received', count: transactions.filter(t => t.type === 'transfer_received').length },
    { key: 'deposits', label: 'Deposits', count: transactions.filter(t => t.type === 'deposit').length },
  ];

  // Filter and sort transactions
  let filteredTransactions = transactions.filter(transaction => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        transaction.reference?.toLowerCase().includes(query) ||
        transaction.recipient?.toLowerCase().includes(query) ||
        transaction.sender?.toLowerCase().includes(query) ||
        transaction.amount.toString().includes(query);
      
      if (!matchesSearch) return false;
    }

    // Type filter
    if (selectedFilter !== 'all') {
      switch (selectedFilter) {
        case 'sent':
          return transaction.type === 'transfer_sent';
        case 'received':
          return transaction.type === 'transfer_received';
        case 'deposits':
          return transaction.type === 'deposit';
        default:
          return true;
      }
    }

    return true;
  });

  // Sort transactions
  filteredTransactions = filteredTransactions.sort((a, b) => {
    const dateA = new Date(a.timestamp).getTime();
    const dateB = new Date(b.timestamp).getTime();
    return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
  });

  // Apply limit if specified
  if (limit) {
    filteredTransactions = filteredTransactions.slice(0, limit);
  }

  return (
    <Card className="overflow-hidden shadow-elevated rounded-3xl border-0">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="rounded-xl"
          >
            <ArrowUpDown size={16} className={cn(
              "transition-transform",
              sortOrder === 'asc' && "rotate-180"
            )} />
          </Button>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="relative mb-4">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-2xl border-0 bg-muted/50"
            />
          </div>
        )}

        {/* Filter Tabs */}
        {showFilters && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <Button
                key={filter.key}
                variant={selectedFilter === filter.key ? "primary" : "ghost"}
                size="sm"
                onClick={() => setSelectedFilter(filter.key as any)}
                className="rounded-full whitespace-nowrap"
              >
                {filter.label}
                {filter.count > 0 && (
                  <span className={cn(
                    "ml-2 px-2 py-0.5 rounded-full text-xs",
                    selectedFilter === filter.key 
                      ? "bg-primary-foreground/20" 
                      : "bg-muted"
                  )}>
                    {filter.count}
                  </span>
                )}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Transaction List */}
      <div className="divide-y divide-border/30">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div key={transaction.id} className="px-6">
              <TransactionItem
                {...transaction}
                onClick={() => {
                  // TODO: Navigate to transaction details
                }}
              />
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
              <Calendar size={24} className="text-muted-foreground" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">No transactions found</h4>
            <p className="text-sm text-muted-foreground">
              {searchQuery || selectedFilter !== 'all' 
                ? "Try adjusting your search or filters"
                : "Your transactions will appear here"
              }
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}