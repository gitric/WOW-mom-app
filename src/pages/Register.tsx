import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { getMothers, saveMothers, getLeaders, saveLeaders, generateId } from '@/lib/data';
import type { Mother, Leader } from '@/lib/types';

export default function Register() {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState<'mother' | 'leader'>('mother');
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    zipCode: '',
    numberOfChildren: '',
    childrenAges: '',
    preferredTimes: [] as string[],
    preferredLocations: [] as string[],
  });

  const timeOptions = ['Morning (9am-12pm)', 'Afternoon (1pm-4pm)', 'Evening (6pm-8pm)'];
  const locationOptions = ['Downtown Community Center', 'Westside Library', 'Eastside Church Hall', 'North Park Pavilion', 'Southside Family Center'];

  const updateField = (field: string, value: string | string[]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const toggleTime = (time: string) => {
    setForm(prev => ({
      ...prev,
      preferredTimes: prev.preferredTimes.includes(time)
        ? prev.preferredTimes.filter(t => t !== time)
        : [...prev.preferredTimes, time]
    }));
  };

  const toggleLocation = (loc: string) => {
    setForm(prev => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(loc)
        ? prev.preferredLocations.filter(l => l !== loc)
        : [...prev.preferredLocations, loc]
    }));
  };

  const handleSubmit = () => {
    if (accountType === 'mother') {
      const existing = getMothers().find(m => m.email === form.email);
      if (existing) {
        toast.error('An account with this email already exists');
        return;
      }

      const mother: Mother = {
        id: generateId(),
        email: form.email,
        password: form.password,
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        zipCode: form.zipCode,
        numberOfChildren: parseInt(form.numberOfChildren) || 0,
        childrenAges: form.childrenAges,
        preferredMeetingTimes: form.preferredTimes,
        preferredLocations: form.preferredLocations,
        registrationDate: new Date().toISOString(),
        accountStatus: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const mothers = getMothers();
      mothers.push(mother);
      saveMothers(mothers);
      toast.success('Account created! Please sign in.');
      navigate('/login?role=mother');
    } else {
      const existing = getLeaders().find(l => l.email === form.email);
      if (existing) {
        toast.error('An account with this email already exists');
        return;
      }

      const leader: Leader = {
        id: generateId(),
        email: form.email,
        password: form.password,
        fullName: form.fullName,
        phone: form.phone,
        leaderStatus: 'Pending Approval',
        approvedByAdmin: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const leaders = getLeaders();
      leaders.push(leader);
      saveLeaders(leaders);
      toast.success('Application submitted! An admin will review your account.');
      navigate('/login?role=leader');
    }
  };

  const canProceed = () => {
    if (step === 1) return form.fullName && form.email && form.password && form.phone;
    if (step === 2 && accountType === 'mother') return form.address && form.zipCode;
    if (step === 3 && accountType === 'mother') return form.preferredTimes.length > 0 && form.preferredLocations.length > 0;
    return true;
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <button onClick={() => step === 1 ? navigate('/') : setStep(step - 1)} className="flex items-center text-muted-foreground mb-4">
        <ChevronLeft size={20} />
        <span className="text-sm">Back</span>
      </button>

      <div className="max-w-sm mx-auto">
        <h1 className="text-2xl font-bold mb-1">Create Account</h1>
        <p className="text-muted-foreground text-sm mb-4">Join our community</p>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setAccountType('mother')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-colors ${
              accountType === 'mother' ? 'bg-primary text-primary-foreground border-primary' : 'bg-white text-muted-foreground border-border'
            }`}
          >
            Mother
          </button>
          <button
            onClick={() => setAccountType('leader')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-colors ${
              accountType === 'leader' ? 'bg-primary text-primary-foreground border-primary' : 'bg-white text-muted-foreground border-border'
            }`}
          >
            Group Leader
          </button>
        </div>

        <div className="flex gap-1 mb-6">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? 'bg-primary' : 'bg-border'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input value={form.fullName} onChange={e => updateField('fullName', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="Jane Doe" />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" value={form.email} onChange={e => updateField('email', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="you@example.com" />
            </div>
            <div>
              <Label>Password</Label>
              <div className="relative mt-1.5">
                <Input type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => updateField('password', e.target.value)} className="h-12 rounded-xl pr-10" placeholder="Min 6 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input value={form.phone} onChange={e => updateField('phone', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="555-000-0000" />
            </div>
          </div>
        )}

        {step === 2 && accountType === 'mother' && (
          <div className="space-y-4">
            <div>
              <Label>Address</Label>
              <Input value={form.address} onChange={e => updateField('address', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="123 Main St" />
            </div>
            <div>
              <Label>Zip Code</Label>
              <Input value={form.zipCode} onChange={e => updateField('zipCode', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="90210" />
            </div>
            <div>
              <Label>Number of Children</Label>
              <Input type="number" value={form.numberOfChildren} onChange={e => updateField('numberOfChildren', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="2" />
            </div>
            <div>
              <Label>Children Ages (comma separated)</Label>
              <Input value={form.childrenAges} onChange={e => updateField('childrenAges', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="1, 3, 5" />
            </div>
          </div>
        )}

        {step === 2 && accountType === 'leader' && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">As a group leader, you'll be able to create and manage bible study groups after admin approval.</p>
            <div className="p-4 bg-accent/10 rounded-xl">
              <p className="text-sm text-accent font-medium">What happens next?</p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                <li>Submit your application</li>
                <li>An admin reviews your profile</li>
                <li>Once approved, you can create groups</li>
              </ul>
            </div>
          </div>
        )}

        {step === 3 && accountType === 'mother' && (
          <div className="space-y-6">
            <div>
              <Label className="mb-3 block">Preferred Meeting Times</Label>
              <div className="space-y-3">
                {timeOptions.map(time => (
                  <div key={time} className="flex items-center space-x-3">
                    <Checkbox id={time} checked={form.preferredTimes.includes(time)} onCheckedChange={() => toggleTime(time)} />
                    <label htmlFor={time} className="text-sm">{time}</label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-3 block">Preferred Locations</Label>
              <div className="space-y-3">
                {locationOptions.map(loc => (
                  <div key={loc} className="flex items-center space-x-3">
                    <Checkbox id={loc} checked={form.preferredLocations.includes(loc)} onCheckedChange={() => toggleLocation(loc)} />
                    <label htmlFor={loc} className="text-sm">{loc}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8">
          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canProceed()} className="w-full h-12 rounded-xl text-base">
              Continue
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="w-full h-12 rounded-xl text-base">
              {accountType === 'mother' ? 'Create Account' : 'Submit Application'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}