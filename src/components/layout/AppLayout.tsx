import { MobileNav } from './MobileNav';
import { useSessionStore } from '@/stores/useSessionStore';
import { Navigate } from 'react-router-dom';

interface AppLayoutProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

export function AppLayout({ children, requireAuth = true }: AppLayoutProps) {
  const { isAuthenticated } = useSessionStore();

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="pb-16">
        {children}
      </main>
      {isAuthenticated && <MobileNav />}
    </div>
  );
}