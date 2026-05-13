import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getGroupById, getLeaderById, getActiveMemberCount, getApplicationsByMother, canMotherApply, saveApplications, getApplications, createNotification } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { MapPin, Clock, Users, Calendar, User } from 'lucide-react';
import { toast } from 'sonner';
import { generateId } from '@/lib/data';

export default function MotherGroupDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const group = getGroupById(id || '');
  const leader = group ? getLeaderById(group.leaderId) : null;
  const memberCount = group ? getActiveMemberCount(group.id) : 0;
  const myApps = user ? getApplicationsByMother(user.id) : [];
  const hasApplied = myApps.some(a => a.groupId === id);
  const canApplyNow = user ? canMotherApply(user.id) : false;
  const isFull = group ? memberCount >= group.maxCapacity : false;

  const handleApply = () => {
    if (!user || !group) return;
    if (!canApplyNow) {
      toast.error('You can only apply to 3 groups at a time');
      return;
    }
    if (isFull) {
      toast.error('This group is full');
      return;
    }

    const application = {
      id: generateId(),
      motherId: user.id,
      groupId: group.id,
      applicationDate: new Date().toISOString(),
      status: 'Pending' as const,
      interviewDate: null,
      interviewTimeSlot: null,
      interviewConfirmedByMother: false,
      rejectionReason: null,
      acceptedDate: null,
      activatedDate: null,
      notesFromLeader: null,
      proposedTimeSlots: [],
      updatedAt: new Date().toISOString(),
    };

    const apps = getApplications();
    apps.push(application);
    saveApplications(apps);

    if (leader) {
      createNotification(leader.id, 'Leader', 'New Application', `${user.name} applied to ${group.name}`);
    }

    toast.success('Application submitted successfully!');
    navigate('/mother/applications');
  };

  if (!group) {
    return (
      <AppLayout title="Group Details" showBack>
        <p className="text-center text-muted-foreground py-8">Group not found</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Group Details" showBack>
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-xl font-bold">{group.name}</h2>
            {isFull ? (
              <Badge className="bg-red-100 text-red-700">Full</Badge>
            ) : (
              <Badge className="bg-green-100 text-green-700">Accepting Members</Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{group.description}</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-border space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Group Leader</p>
              <p className="font-medium text-sm">{leader?.fullName || 'Unknown'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Clock size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Meeting Time</p>
              <p className="font-medium text-sm">{group.meetingTime} • {group.meetingFrequency}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-medium text-sm">{group.meetingLocation}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Capacity</p>
              <p className="font-medium text-sm">{memberCount} of {group.maxCapacity} members</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Frequency</p>
              <p className="font-medium text-sm">{group.meetingFrequency}</p>
            </div>
          </div>
        </div>

        <div className="pt-4">
          {hasApplied ? (
            <Button disabled className="w-full h-14 rounded-xl text-base">
              Application Submitted
            </Button>
          ) : isFull ? (
            <Button disabled className="w-full h-14 rounded-xl text-base bg-muted text-muted-foreground">
              Group is Full
            </Button>
          ) : (
            <Button onClick={handleApply} disabled={!canApplyNow} className="w-full h-14 rounded-xl text-base">
              Apply to Group
            </Button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}