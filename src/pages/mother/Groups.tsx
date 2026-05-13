import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { getGroups, getActiveMemberCount, getApplicationsByMother, canMotherApply } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { Search, MapPin, Clock, Users } from 'lucide-react';

export default function MotherGroups() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState<string>('All');
  const groups = getGroups();

  const myApps = user ? getApplicationsByMother(user.id) : [];
  const canApply = user ? canMotherApply(user.id) : false;

  const filteredGroups = useMemo(() => {
    return groups.filter(g => {
      const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase()) || 
                           g.meetingLocation.toLowerCase().includes(search.toLowerCase());
      const matchesTime = timeFilter === 'All' || g.meetingTime === timeFilter;
      return matchesSearch && matchesTime && g.groupStatus !== 'Inactive';
    });
  }, [groups, search, timeFilter]);

  const timeOptions = ['All', 'Morning', 'Afternoon', 'Evening'];

  return (
    <AppLayout title="Find a Group">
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

        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {timeOptions.map(time => (
            <button
              key={time}
              onClick={() => setTimeFilter(time)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                timeFilter === time ? 'bg-primary text-primary-foreground' : 'bg-white border border-border text-muted-foreground'
              }`}
            >
              {time}
            </button>
          ))}
        </div>

        {!canApply && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-xs text-amber-800">You have 3 active applications. Wait for a response before applying to more groups.</p>
          </div>
        )}

        <div className="space-y-3">
          {filteredGroups.map(group => {
            const memberCount = getActiveMemberCount(group.id);
            const isFull = memberCount >= group.maxCapacity;
            const hasApplied = myApps.some(a => a.groupId === group.id);

            return (
              <div
                key={group.id}
                onClick={() => navigate(`/mother/groups/${group.id}`)}
                className="bg-white rounded-2xl p-4 border border-border shadow-sm active:scale-[0.98] transition-transform"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-foreground">{group.name}</h3>
                  {isFull ? (
                    <Badge variant="secondary" className="bg-red-100 text-red-700">Full</Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-green-100 text-green-700">Open</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{group.description}</p>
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
                    {memberCount}/{group.maxCapacity}
                  </span>
                </div>
                {hasApplied && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <span className="text-xs font-medium text-primary">Already Applied</span>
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