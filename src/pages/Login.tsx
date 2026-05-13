import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get('role') as 'mother' | 'leader' | 'admin' | null;
  const [role, setRole] = useState<'mother' | 'leader' | 'admin'>(roleParam || 'mother');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password, role);
    if (success) {
      toast.success('Welcome back!');
      if (role === 'mother') navigate('/mother/groups');
      else if (role === 'leader') navigate('/leader/dashboard');
      else navigate('/admin/dashboard');
    } else {
      toast.error('Invalid credentials. Please try again.');
    }
  };

  const roleLabels = { mother: 'Mother', leader: 'Group Leader', admin: 'Admin' };

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <button onClick={() => navigate('/')} className="flex items-center text-muted-foreground mb-6">
        <ChevronLeft size={20} />
        <span className="text-sm">Back</span>
      </button>

      <div className="max-w-sm mx-auto">
        <h1 className="text-2xl font-bold mb-1">Welcome Back</h1>
        <p className="text-muted-foreground text-sm mb-6">Sign in as a {roleLabels[role]}</p>

        {!roleParam && (
          <div className="flex gap-2 mb-6">
            {(['mother', 'leader', 'admin'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-colors ${
                  role === r ? 'bg-primary text-primary-foreground border-primary' : 'bg-white text-muted-foreground border-border'
                }`}
              >
                {roleLabels[r]}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 h-12 rounded-xl"
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-1.5">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-12 rounded-xl pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full h-12 rounded-xl text-base mt-2">
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <button onClick={() => navigate('/register')} className="text-primary font-medium">
              Sign up
            </button>
          </p>
        </div>

        {role === 'admin' && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground text-center">
              Demo: admin@wowmom.org / admin123
            </p>
          </div>
        )}
      </div>
    </div>
  );
}