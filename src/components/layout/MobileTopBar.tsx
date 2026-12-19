import { Icon } from '../ui/Icon';
import type { RouteId } from '../../types';

interface MobileTopBarProps {
  activeRoute: RouteId;
  onOpenMenu: () => void;
  onNavigate: (route: RouteId) => void;
  onJumpToFaqs?: () => void;
}

export function MobileTopBar({
  activeRoute,
  onOpenMenu,
  onNavigate,
  onJumpToFaqs,
}: MobileTopBarProps) {
  return (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-30">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenMenu}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
        >
          <Icon name="menu" className="text-headline-md" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-light-primary text-light-on-primary">
            <Icon name="support_agent" className="text-headline-sm" />
          </div>
          <span className="font-headline text-headline-sm text-light-on-surface whitespace-nowrap">
            SmartSupport
          </span>
        </button>
      </div>

      {activeRoute === 'chat' ? (
        <button
          type="button"
          aria-label="Toggle FAQs and support info"
          onClick={onJumpToFaqs}
          className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5 text-light-primary cursor-pointer"
        >
          <Icon name="help" className="text-body-lg" />
          <span className="font-label text-label-md">FAQs</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className="inline-flex items-center gap-1.5 rounded-md bg-light-primary px-3 py-1.5 text-light-on-primary whitespace-nowrap cursor-pointer"
        >
          <Icon name="chat" className="text-body-lg" />
          <span className="font-label text-label-md">
            {activeRoute === 'dashboard' ? 'Open Chat' : 'Chat'}
          </span>
        </button>
      )}
    </header>
  );
}
