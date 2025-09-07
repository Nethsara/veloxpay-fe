import { Plus, Send, Download, ArrowUpDown } from 'lucide-react';
import { Button } from './button';
import { useUiStore } from '@/stores/useUiStore';
import { useNavigate } from 'react-router-dom';

export function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      icon: Plus,
      label: 'Deposit',
      onClick: () => navigate('/deposit'),
      variant: 'primary' as const,
    },
    {
      icon: Send,
      label: 'Send',
      onClick: () => navigate('/transfer'),
      variant: 'outline' as const,
    },
    {
      icon: Download,
      label: 'Withdraw',
      onClick: () => navigate('/withdraw'),
      variant: 'outline' as const,
    },
    {
      icon: ArrowUpDown,
      label: 'Swap',
      onClick: () => {}, // TODO: Implement swap
      variant: 'outline' as const,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-2">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Button
            key={action.label}
            variant={action.variant}
            size="lg"
            onClick={action.onClick}
            className="flex-col h-24 gap-3 text-center"
          >
            <Icon size={28} strokeWidth={1.5} />
            <span className="text-sm font-semibold">{action.label}</span>
          </Button>
        );
      })}
    </div>
  );
}