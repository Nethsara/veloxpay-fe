import { ArrowDownLeft, ArrowUpRight, Loader2 } from 'lucide-react';
import { Badge } from './badge';
import { formatCurrency, formatDateTime, formatAddress, getStatusColor } from '@/lib/format';

interface TransactionItemProps {
  id: string;
  type: 'deposit' | 'withdraw' | 'transfer_sent' | 'transfer_received';
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  timestamp: string;
  recipient?: string;
  sender?: string;
  reference?: string;
  onClick?: () => void;
}

export function TransactionItem({
  id,
  type,
  amount,
  status,
  timestamp,
  recipient,
  sender,
  reference,
  onClick,
}: TransactionItemProps) {
  const getIcon = () => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft size={20} className="text-success" />;
      case 'withdraw':
        return <ArrowUpRight size={20} className="text-warning" />;
      case 'transfer_sent':
        return <ArrowUpRight size={20} className="text-muted-foreground" />;
      case 'transfer_received':
        return <ArrowDownLeft size={20} className="text-success" />;
      default:
        return <Loader2 size={20} className="animate-spin" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'deposit':
        return 'Deposit';
      case 'withdraw':
        return 'Withdrawal';
      case 'transfer_sent':
        return `Sent to ${recipient ? formatAddress(recipient) : 'Unknown'}`;
      case 'transfer_received':
        return `Received from ${sender ? formatAddress(sender) : 'Unknown'}`;
      default:
        return 'Transaction';
    }
  };

  const getAmountPrefix = () => {
    switch (type) {
      case 'deposit':
      case 'transfer_received':
        return '+';
      case 'withdraw':
      case 'transfer_sent':
        return '-';
      default:
        return '';
    }
  };

  return (
    <div
      className="flex items-center gap-4 p-4 hover:bg-accent/50 cursor-pointer transition-smooth rounded-xl"
      onClick={onClick}
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
        {getIcon()}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium text-foreground truncate">
            {getTitle()}
          </h4>
          <Badge 
            variant={getStatusColor(status) as any}
            className="text-xs"
          >
            {status}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{formatDateTime(timestamp)}</span>
          {reference && (
            <>
              <span>•</span>
              <span className="truncate">{reference}</span>
            </>
          )}
        </div>
      </div>

      <div className="text-right">
        <p className={`font-semibold ${
          type === 'deposit' || type === 'transfer_received' 
            ? 'text-success' 
            : 'text-foreground'
        }`}>
          {getAmountPrefix()}{formatCurrency(amount)}
        </p>
        <p className="text-xs text-muted-foreground">
          {id.slice(0, 8)}...
        </p>
      </div>
    </div>
  );
}