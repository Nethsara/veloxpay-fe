import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/useUiStore';
import { Home, ArrowUpDown, Clock, User, Wallet } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { id: 'home', icon: Home, label: 'Home', href: '/' },
  { id: 'transfer', icon: ArrowUpDown, label: 'Transfer', href: '/transfer' },
  { id: 'wallet', icon: Wallet, label: 'Wallet', href: '/wallet' },
  { id: 'history', icon: Clock, label: 'History', href: '/history' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function MobileNav() {
  const location = useLocation();
  const { currentTab, setCurrentTab } = useUiStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-floating">
      <div className="flex items-center justify-around px-2 py-2 safe-area-pb">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.id}
              to={item.href}
              onClick={() => setCurrentTab(item.id)}
              className={cn(
                "flex flex-col items-center justify-center px-3 py-2 rounded-xl transition-smooth touch-target",
                isActive 
                  ? "text-primary bg-primary-lighter" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon 
                size={20} 
                className={cn(
                  "mb-1 transition-smooth",
                  isActive && "text-primary"
                )} 
              />
              <span className={cn(
                "text-xs font-medium transition-smooth",
                isActive ? "text-primary" : "text-muted-foreground"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}