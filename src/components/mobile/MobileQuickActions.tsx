import { Plus, Send, Download, ArrowUpDown, Scan, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

export function MobileQuickActions() {
  const navigate = useNavigate();

  const primaryActions = [
    {
      icon: Plus,
      label: 'Add Money',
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
      icon: Scan,
      label: 'Scan',
      onClick: () => {}, // TODO: Implement QR scan
      variant: 'outline' as const,
    },
  ];

  const secondaryActions = [
    {
      icon: ArrowUpDown,
      label: 'Exchange',
      onClick: () => {},
    },
    {
      icon: MoreHorizontal,
      label: 'More',
      onClick: () => {},
    },
  ];

  return (
    <div className="space-y-6">
      {/* Primary Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        {primaryActions.map((action) => {
          const Icon = action.icon;
          return (
            <Button
              key={action.label}
              variant={action.variant}
              size="lg"
              onClick={action.onClick}
              className="flex-col h-28 gap-3 text-center group hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <div className="p-3 rounded-2xl bg-current/10 group-hover:bg-current/20 transition-colors">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold">{action.label}</span>
            </Button>
          );
        })}
      </div>

      {/* Secondary Actions */}
      <Card className="p-4 rounded-2xl shadow-card border-0 bg-muted/30">
        <div className="grid grid-cols-2 gap-3">
          {secondaryActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                variant="ghost"
                size="sm"
                onClick={action.onClick}
                className="flex-col h-20 gap-2 rounded-xl hover:bg-background/50"
              >
                <Icon size={20} strokeWidth={1.5} />
                <span className="text-xs font-medium">{action.label}</span>
              </Button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}