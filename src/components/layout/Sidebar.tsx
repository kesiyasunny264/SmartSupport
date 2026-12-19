import { NAV_ITEMS, getInitials } from '../../data/supportData';
import type { RouteId } from '../../types';
import { Icon } from '../ui/Icon';

interface SidebarProps {
  activeRoute: RouteId;
  isOpen: boolean;
  agentName: string;
  onNavigate: (route: RouteId) => void;
  onClose: () => void;
}

export function Sidebar({
  activeRoute,
  isOpen,
  agentName,
  onNavigate,
  onClose,
}: SidebarProps) {
  const initials = getInitials(agentName);

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 bg-light-scrim/40 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-surface-enter ease-surface-enter lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:w-60 lg:shrink-0 flex flex-col justify-between bg-light-surface-container-lowest border-r border-light-outline-variant ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6 p-4">
          {/* Brand Logo */}
          <div className="flex items-center justify-between px-2 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-light-primary text-light-on-primary shadow-sm">
                <Icon name="support_agent" filled className="text-headline-md" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-headline-sm text-light-on-surface leading-none whitespace-nowrap">
                  SmartSupport
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                  Commerce CX
                </span>
              </div>
            </button>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={onClose}
              className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
            >
              <Icon name="close" className="text-headline-md" />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Primary navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeRoute;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                    isActive
                      ? 'bg-light-secondary-container text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      name={item.icon}
                      filled={isActive}
                      className="text-headline-md shrink-0"
                    />
                    <span className="font-label text-label-lg whitespace-nowrap truncate">
                      {item.label}
                    </span>
                  </span>
                  {item.hasLiveDot && (
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-success"
                      aria-label="Live"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Workspace Agent Footer */}
        <div className="p-4 border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="flex w-full items-center gap-3 rounded-md bg-light-surface-container-low p-2.5 text-left transition-colors duration-state-change hover:bg-light-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
              <span className="font-label text-label-md">{initials}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-label text-label-md text-light-on-surface truncate">
                {agentName}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                Support Lead
              </p>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
