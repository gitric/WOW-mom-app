import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';
import { Heart, Users, Shield, Baby, BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MadeWithDyad } from '@/components/made-with-dyad';

export default function Index() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'mother') navigate('/mother/groups');
      else if (user.role === 'leader') navigate('/leader/dashboard');
      else if (user.role === 'admin') navigate('/admin/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <div className="min-h-screen bg-[#FDF8F3] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center mb-6 shadow-sm rotate-3">
          <Heart className="w-12 h-12 text-primary" fill="currentColor" fillOpacity={0.2} />
        </div>
        
        <h1 className="text-4xl font-bold text-foreground mb-2 tracking-tight">WOW Mom</h1>
        <p className="text-muted-foreground text-center mb-2 max-w-xs text-sm leading-relaxed">
          Bible Study Group Management for Mothers
        </p>
        
        <div className="flex items-center gap-2 mb-10">
          <BookOpen size={14} className="text-primary" />
          <span className="text-xs text-muted-foreground">Grow in faith together</span>
        </div>

        <div className="w-full max-w-xs space-y-3">
          <Button
            onClick={() => navigate('/login?role=mother')}
            className="w-full h-14 text-base rounded-2xl bg-white hover:bg-white/90 text-foreground shadow-sm border border-border hover:border-primary/30 transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
              <Baby className="w-4 h-4 text-primary" />
            </div>
            <span className="flex-1 text-left">I'm a Mother</span>
            <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </Button>
          
          <Button
            onClick={() => navigate('/login?role=leader')}
            className="w-full h-14 text-base rounded-2xl bg-white hover:bg-white/90 text-foreground shadow-sm border border-border hover:border-accent/30 transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-3">
              <Users className="w-4 h-4 text-accent" />
            </div>
            <span className="flex-1 text-left">I'm a Group Leader</span>
            <ArrowRight size={16} className="text-muted-foreground group-hover:text-accent transition-colors" />
          </Button>
          
          <Button
            onClick={() => navigate('/login?role=admin')}
            className="w-full h-14 text-base rounded-2xl bg-white hover:bg-white/90 text-foreground shadow-sm border border-border hover:border-muted-foreground/30 transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-3">
              <Shield className="w-4 h-4 text-muted-foreground" />
            </div>
            <span className="flex-1 text-left">I'm an Admin</span>
            <ArrowRight size={16} className="text-muted-foreground group-hover:text-foreground transition-colors" />
          </Button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            New here?{' '}
            <button onClick={() => navigate('/register')} className="text-primary font-semibold hover:underline">
              Create an account
            </button>
          </p>
        </div>
      </div>
      
      <div className="pb-6">
        <MadeWithDyad />
      </div>
    </div>
  );
}