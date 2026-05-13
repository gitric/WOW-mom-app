import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import { getGroupsByLeader, saveGroups, getGroups, generateId, getActiveMemberCount } from '@/lib/data';
import type { Group } from '@/lib/types';
import { toast } from 'sonner';
import { Plus, Pencil, Users } from 'lucide-react';

export default function LeaderGroupManagement() {
  const { user } = useAuth();
  const [groups, setGroups] = useState<Group[]>([]);
  const [editing, setEditing] = useState<Group | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: '',
    description: '',
    meetingTime: 'Morning' as const,
    meetingLocation: '',
    meetingZipCode: '',
    maxCapacity: 8,
    meetingFrequency: 'Weekly' as const,
  });

  useEffect(() => {
    if (user) setGroups(getGroupsByLeader(user.id));
  }, [user]);

  const resetForm = () => {
    setForm({
      name: '',
      description: '',
      meetingTime: 'Morning',
      meetingLocation: '',
      meetingZipCode: '',
      maxCapacity: 8,
      meetingFrequency: 'Weekly',
    });
    setEditing(null);
  };

  const handleSave = () => {
    if (!user) return;
    const allGroups = getGroups();

    if (editing) {
      const idx = allGroups.findIndex(g => g.id === editing.id);
      if (idx >= 0) {
        allGroups[idx] = {
          ...allGroups[idx],
          ...form,
          updatedAt: new Date().toISOString(),
        };
      }
      toast.success('Group updated');
    } else {
      const newGroup: Group = {
        id: generateId(),
        leaderId: user.id,
        groupStatus: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...form,
      };
      allGroups.push(newGroup);
      toast.success('Group created');
    }

    saveGroups(allGroups);
    setGroups(getGroupsByLeader(user.id));
    setShowForm(false);
    resetForm();
  };

  const handleEdit = (group: Group) => {
    setEditing(group);
    setForm({
      name: group.name,
      description: group.description,
      meetingTime: group.meetingTime,
      meetingLocation: group.meetingLocation,
      meetingZipCode: group.meetingZipCode,
      maxCapacity: group.maxCapacity,
      meetingFrequency: group.meetingFrequency,
    });
    setShowForm(true);
  };

  return (
    <AppLayout title="My Groups">
      <div className="space-y-4">
        {!showForm ? (
          <>
            <Button onClick={() => { resetForm(); setShowForm(true); }} className="w-full h-12 rounded-xl">
              <Plus size={18} className="mr-2" />
              Create New Group
            </Button>

            <div className="space-y-3">
              {groups.map(group => {
                const count = getActiveMemberCount(group.id);
                return (
                  <div key={group.id} className="bg-white rounded-2xl p-4 border border-border shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{group.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{group.meetingTime} • {group.meetingLocation.split(',')[0]}</p>
                      </div>
                      <button onClick={() => handleEdit(group)} className="p-2">
                        <Pencil size={16} className="text-muted-foreground" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users size={14} />
                      {count}/{group.maxCapacity} members
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <h2 className="font-semibold">{editing ? 'Edit Group' : 'New Group'}</h2>
            <div>
              <Label>Group Name</Label>
              <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="mt-1.5 h-12 rounded-xl" />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="mt-1.5 rounded-xl" rows={3} />
            </div>
            <div>
              <Label>Meeting Time</Label>
              <Select value={form.meetingTime} onValueChange={(v: any) => setForm({...form, meetingTime: v})}>
                <SelectTrigger className="mt-1.5 h-12 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Morning">Morning (9am-12pm)</SelectItem>
                  <SelectItem value="Afternoon">Afternoon (1pm-4pm)</SelectItem>
                  <SelectItem value="Evening">Evening (6pm-8pm)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Location</Label>
              <Input value={form.meetingLocation} onChange={e => setForm({...form, meetingLocation: e.target.value})} className="mt-1.5 h-12 rounded-xl" placeholder="Address" />
            </div>
            <div>
              <Label>Zip Code</Label>
              <Input value={form.meetingZipCode} onChange={e => setForm({...form, meetingZipCode: e.target.value})} className="mt-1.5 h-12 rounded-xl" />
            </div>
            <div>
              <Label>Max Capacity (2-15)</Label>
              <Input type="number" min={2} max={15} value={form.maxCapacity} onChange={e => setForm({...form, maxCapacity: parseInt(e.target.value) || 2})} className="mt-1.5 h-12 rounded-xl" />
            </div>
            <div>
              <Label>Frequency</Label>
              <Select value={form.meetingFrequency} onValueChange={(v: any) => setForm({...form, meetingFrequency: v})}>
                <SelectTrigger className="mt-1.5 h-12 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                  <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowForm(false)} className="flex-1 h-12 rounded-xl">Cancel</Button>
              <Button onClick={handleSave} className="flex-1 h-12 rounded-xl">Save</Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}