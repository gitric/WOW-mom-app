import { useAuth } from '@/context/AuthContext';
import { LogOut, Bell, ChevronLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function TopBar({ title, showBack }: { title: string; showBack?: boolean }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-2">
          {showBack && (
            <button onClick={() => navigate(-1)} className="p-1 -ml-1">
              <ChevronLeft size={24} className="text-foreground" />
            </button>
          )}
          <h1 className="text-lg font-semibold text-foreground">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {user && (
            <>
              <button className="p-2 relative">
                <Bell size={20} className="text-muted-foreground" />
              </button>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="h-8 w-8">
                <LogOut size={18} className="text-muted-foreground" />
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}