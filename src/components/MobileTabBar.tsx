import { MessageSquare, Users, Brain, Settings } from 'lucide-react';

export type MobileTab = 'chat' | 'sessions' | 'workspace' | 'settings';

interface MobileTabBarProps {
  activeTab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
  /** Number of sessions with unread messages */
  unreadCount?: number;
}

const tabs: { id: MobileTab; label: string; icon: typeof MessageSquare }[] = [
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'sessions', label: 'Sessions', icon: Users },
  { id: 'workspace', label: 'Workspace', icon: Brain },
  { id: 'settings', label: 'Settings', icon: Settings },
];

/** Bottom tab bar for mobile navigation. Only rendered on viewports < 768px. */
export function MobileTabBar({ activeTab, onTabChange, unreadCount = 0 }: MobileTabBarProps) {
  return (
    <nav className="md:hidden flex items-stretch bg-card border-t border-border shrink-0 z-50" aria-label="Mobile navigation">
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 min-h-[52px] cursor-pointer border-none transition-colors ${
              isActive
                ? 'bg-primary/10 text-primary'
                : 'bg-transparent text-muted-foreground active:bg-muted'
            }`}
          >
            <span className="relative">
              <Icon size={20} aria-hidden="true" />
              {id === 'sessions' && unreadCount > 0 && (
                <span className="absolute -top-1 -right-2 w-4 h-4 bg-primary text-primary-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wide">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
