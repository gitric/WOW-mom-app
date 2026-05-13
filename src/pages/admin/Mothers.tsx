import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { getMothers, saveMothers } from '@/lib/data';
import { Search, Baby, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminMothers() {
  const [search, setSearch] = useState('');
  const [mothers, setMothers] = useState(getMothers());

  const filtered = mothers.filter(m => 
    m.fullName.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.zipCode.includes(search)
  );

  const toggleStatus = (id: string) => {
    const all = getMothers();
    const idx = all.findIndex(m => m.id === id);
    if (idx >= 0) {
      all[idx].accountStatus = all[idx].accountStatus === 'Active' ? 'Inactive' : 'Active';
      all[idx].updatedAt = new Date().toISOString();
      saveMothers(all);
      setMothers([...all]);
      toast.success('Status updated');
    }
  };

  return (
    <AppLayout title="Mothers">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search mothers..."
            className="pl-10 h-12 rounded-xl"
          />
        </div>

        <div className="space-y-3">
          {filtered.map(mother => (
            <div key={mother.id} className="bg-white rounded-2xl p-4 border border-border shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-sm">{mother.fullName}</h3>
                  <p className="text-xs text-muted-foreground">Joined {new Date(mother.registrationDate).toLocaleDateString()}</p>
                </div>
                <button onClick={() => toggleStatus(mother.id)}>
                  <Badge className={mother.accountStatus === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                    {mother.accountStatus}
                  </Badge>
                </button>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-primary" />
                  {mother.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-primary" />
                  {mother.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Baby size={14} className="text-primary" />
                  {mother.numberOfChildren} children • {mother.childrenAges}
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border flex flex-wrap gap-1">
                {mother.preferredMeetingTimes.map(time => (
                  <span key={time} className="text-[10px] bg-secondary px-2 py-1 rounded-full">{time}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}