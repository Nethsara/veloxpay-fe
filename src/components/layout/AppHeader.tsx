import { Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSessionStore } from '@/stores/useSessionStore';
import { formatCurrency } from '@/lib/format';

interface AppHeaderProps {
  title?: string;
  showBalance?: boolean;
  onMenuClick?: () => void;
}

export function AppHeader({ 
  title = "VeloxPay", 
  showBalance = false,
  onMenuClick 
}: AppHeaderProps) {
  const { user } = useSessionStore();

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 safe-area-pt">
        <div className="flex items-center gap-3">
          {onMenuClick && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onMenuClick}
              className="md:hidden"
            >
              <Menu size={20} />
            </Button>
          )}
          
          <div>
            <h1 className="text-lg font-semibold text-foreground">{title}</h1>
            {showBalance && user && (
              <p className="text-sm text-muted-foreground">
                Welcome back, {user.name.split(' ')[0]}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showBalance && (
            <div className="text-right mr-2">
              <p className="text-xs text-muted-foreground">Balance</p>
              <p className="text-sm font-semibold text-foreground">
                {formatCurrency(2450.25)}
              </p>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="icon-sm"
            className="relative"
          >
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full text-[10px] text-primary-foreground flex items-center justify-center">
              2
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}