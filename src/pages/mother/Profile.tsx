import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { getMotherById, saveMothers, getMothers } from '@/lib/data';
import { toast } from 'sonner';

export default function MotherProfile() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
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

  useEffect(() => {
    if (user) {
      const mother = getMotherById(user.id);
      if (mother) {
        setForm({
          fullName: mother.fullName,
          phone: mother.phone,
          address: mother.address,
          zipCode: mother.zipCode,
          numberOfChildren: mother.numberOfChildren.toString(),
          childrenAges: mother.childrenAges,
          preferredTimes: mother.preferredMeetingTimes,
          preferredLocations: mother.preferredLocations,
        });
      }
    }
  }, [user]);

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

  const handleSave = () => {
    if (!user) return;
    const mothers = getMothers();
    const idx = mothers.findIndex(m => m.id === user.id);
    if (idx >= 0) {
      mothers[idx] = {
        ...mothers[idx],
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        zipCode: form.zipCode,
        numberOfChildren: parseInt(form.numberOfChildren) || 0,
        childrenAges: form.childrenAges,
        preferredMeetingTimes: form.preferredTimes,
        preferredLocations: form.preferredLocations,
        updatedAt: new Date().toISOString(),
      };
      saveMothers(mothers);
      toast.success('Profile updated successfully');
    }
  };

  return (
    <AppLayout title="My Profile">
      <div className="space-y-5">
        <div>
          <Label>Full Name</Label>
          <Input value={form.fullName} onChange={e => updateField('fullName', e.target.value)} className="mt-1.5 h-12 rounded-xl" />
        </div>
        <div>
          <Label>Phone</Label>
          <Input value={form.phone} onChange={e => updateField('phone', e.target.value)} className="mt-1.5 h-12 rounded-xl" />
        </div>
        <div>
          <Label>Address</Label>
          <Input value={form.address} onChange={e => updateField('address', e.target.value)} className="mt-1.5 h-12 rounded-xl" />
        </div>
        <div>
          <Label>Zip Code</Label>
          <Input value={form.zipCode} onChange={e => updateField('zipCode', e.target.value)} className="mt-1.5 h-12 rounded-xl" />
        </div>
        <div>
          <Label>Number of Children</Label>
          <Input type="number" value={form.numberOfChildren} onChange={e => updateField('numberOfChildren', e.target.value)} className="mt-1.5 h-12 rounded-xl" />
        </div>
        <div>
          <Label>Children Ages</Label>
          <Input value={form.childrenAges} onChange={e => updateField('childrenAges', e.target.value)} className="mt-1.5 h-12 rounded-xl" placeholder="1, 3, 5" />
        </div>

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

        <Button onClick={handleSave} className="w-full h-12 rounded-xl text-base">
          Save Changes
        </Button>
      </div>
    </AppLayout>
  );
}