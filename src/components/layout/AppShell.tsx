import { useState, type ReactNode } from 'react';
import type { RouteId } from '../../types';
import { MobileTopBar } from './MobileTopBar';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  activeRoute: RouteId;
  agentName: string;
  onNavigate: (route: RouteId) => void;
  onJumpToFaqs?: () => void;
  children: ReactNode;
}

export function AppShell({
  activeRoute,
  agentName,
  onNavigate,
  onJumpToFaqs,
  children,
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (route: RouteId) => {
    setSidebarOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface">
      <MobileTopBar
        activeRoute={activeRoute}
        onOpenMenu={() => setSidebarOpen(true)}
        onNavigate={handleNavigate}
        onJumpToFaqs={onJumpToFaqs}
      />

      <Sidebar
        activeRoute={activeRoute}
        isOpen={sidebarOpen}
        agentName={agentName}
        onNavigate={handleNavigate}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}
