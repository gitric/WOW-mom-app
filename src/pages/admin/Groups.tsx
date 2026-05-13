import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { getGroups, saveGroups, getLeaderById, getActiveMemberCount } from '@/lib/data';
import { Search, MapPin, Clock, Users, User } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminGroups() {
  const [search, setSearch] = useState('');
  const [groups, setGroups] = useState(getGroups());

  const filtered = groups.filter(g => 
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.meetingLocation.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    const all = getGroups();
    const idx = all.findIndex(g => g.id === id);
    if (idx >= 0) {
      all[idx].groupStatus = all[idx].groupStatus === 'Active' ? 'Inactive' : 'Active';
      all[idx].updatedAt = new Date().toISOString();
      saveGroups(all);
      setGroups([...all]);
      toast.success('Group status updated');
    }
  };

  return (
    <AppLayout title="Groups">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search groups..."
            className="pl-10 h-12 rounded-xl"
          />
        </div>

        <div className="space-y-3">
          {filtered.map(group => {
            const leader = getLeaderById(group.leaderId);
            const count = getActiveMemberCount(group.id);
            const isFull = count >= group.maxCapacity;
            return (
              <div key={group.id} className="bg-white rounded-2xl p-4 border border-border shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-sm">{group.name}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <User size={12} />
                      {leader?.fullName || 'No leader'}
                    </p>
                  </div>
                  <button onClick={() => toggleStatus(group.id)}>
                    <Badge className={group.groupStatus === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {group.groupStatus}
                    </Badge>
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{group.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock size={14} className="text-primary" />
                    {group.meetingTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} className="text-primary" />
                    {group.meetingLocation.split(',')[0]}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} className="text-primary" />
                    {count}/{group.maxCapacity}
                  </span>
                </div>
                {isFull && (
                  <div className="mt-2">
                    <Badge className="bg-red-100 text-red-700 text-[10px]">At Capacity</Badge>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}