import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Home, Search, FileText, Users, Settings, LayoutDashboard, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const motherLinks = [
    { path: '/mother/groups', icon: Search, label: 'Groups' },
    { path: '/mother/applications', icon: FileText, label: 'My Apps' },
    { path: '/mother/profile', icon: Home, label: 'Profile' },
  ];

  const leaderLinks = [
    { path: '/leader/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/leader/applications', icon: FileText, label: 'Apps' },
    { path: '/leader/roster', icon: Users, label: 'Roster' },
    { path: '/leader/group', icon: Settings, label: 'Group' },
  ];

  const adminLinks = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/mothers', icon: Users, label: 'Mothers' },
    { path: '/admin/groups', icon: MessageSquare, label: 'Groups' },
    { path: '/admin/leaders', icon: Settings, label: 'Leaders' },
  ];

  const links = user.role === 'mother' ? motherLinks : user.role === 'leader' ? leaderLinks : adminLinks;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-border z-50 safe-area-pb">
      <div className="flex justify-around items-center h-16">
        {links.map((link) => {
          const isActive = location.pathname.startsWith(link.path);
          const Icon = link.icon;
          return (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-0.5 relative",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{link.label}</span>
              {isActive && (
                <div className="absolute -top-0.5 w-1 h-1 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}