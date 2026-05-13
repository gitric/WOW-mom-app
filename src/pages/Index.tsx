import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';
import { Heart, Users, Shield, Baby } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    <div className="min-h-screen bg-gradient-to-b from-[#FDF8F3] to-[#F5E6D8] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <Heart className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">WOW Mom</h1>
        <p className="text-muted-foreground text-center mb-10 max-w-xs">
          Bible Study Group Management for Mothers
        </p>

        <div className="w-full max-w-xs space-y-3">
          <Button
            onClick={() => navigate('/login?role=mother')}
            className="w-full h-14 text-base rounded-xl bg-white hover:bg-white/90 text-foreground shadow-sm border border-border"
          >
            <Baby className="w-5 h-5 mr-2 text-primary" />
            I'm a Mother
          </Button>
          <Button
            onClick={() => navigate('/login?role=leader')}
            className="w-full h-14 text-base rounded-xl bg-white hover:bg-white/90 text-foreground shadow-sm border border-border"
          >
            <Users className="w-5 h-5 mr-2 text-accent" />
            I'm a Group Leader
          </Button>
          <Button
            onClick={() => navigate('/login?role=admin')}
            className="w-full h-14 text-base rounded-xl bg-white hover:bg-white/90 text-foreground shadow-sm border border-border"
          >
            <Shield className="w-5 h-5 mr-2 text-muted-foreground" />
            I'm an Admin
          </Button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            New here?{' '}
            <button onClick={() => navigate('/register')} className="text-primary font-medium">
              Create an account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}