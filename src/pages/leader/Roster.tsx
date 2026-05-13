import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/context/AuthContext';
import { getGroupsByLeader, getApplicationsByGroup, getMotherById } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, Mail, Baby, User } from 'lucide-react';

export default function LeaderRoster() {
  const { user } = useAuth();
  const groups = user ? getGroupsByLeader(user.id) : [];
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id || '');

  const activeMembers = selectedGroupId
    ? getApplicationsByGroup(selectedGroupId).filter(a => a.status === 'Active')
    : [];

  return (
    <AppLayout title="Group Roster">
      <div className="space-y-4">
        {groups.length > 1 && (
          <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
            <SelectTrigger className="h-12 rounded-xl">
              <SelectValue placeholder="Select a group" />
            </SelectTrigger>
            <SelectContent>
              {groups.map(g => (
                <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <div className="space-y-3">
          {activeMembers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No active members in this group yet.</p>
            </div>
          ) : (
            activeMembers.map(app => {
              const mother = getMotherById(app.motherId);
              if (!mother) return null;
              return (
                <div key={app.id} className="bg-white rounded-2xl p-4 border border-border shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{mother.fullName}</h3>
                      <p className="text-xs text-muted-foreground">Member since {app.activatedDate && new Date(app.activatedDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs text-muted-foreground">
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
                      {mother.numberOfChildren} children (ages: {mother.childrenAges || 'N/A'})
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AppLayout>
  );
}