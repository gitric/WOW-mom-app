import { BottomNav } from './BottomNav';
import { TopBar } from './TopBar';

export function AppLayout({ children, title, showBack }: { children: React.ReactNode; title: string; showBack?: boolean }) {
  return (
    <div className="min-h-screen bg-background pb-20 safe-area-pt">
      <TopBar title={title} showBack={showBack} />
      <main className="px-4 py-4 max-w-lg mx-auto">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}