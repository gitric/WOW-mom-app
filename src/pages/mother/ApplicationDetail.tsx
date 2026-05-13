import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getApplicationById, getGroupById, getLeaderById, saveApplications, getApplications, createNotification } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { Clock, MapPin, User, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export default function MotherApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const application = getApplicationById(id || '');
  const group = application ? getGroupById(application.groupId) : null;
  const leader = group ? getLeaderById(group.leaderId) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-800';
      case 'Interview Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Accepted': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Active': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleConfirmInterview = (slot: string) => {
    if (!application || !user || !group) return;
    const apps = getApplications();
    const idx = apps.findIndex(a => a.id === application.id);
    if (idx >= 0) {
      apps[idx] = {
        ...apps[idx],
        interviewTimeSlot: slot,
        interviewConfirmedByMother: true,
        status: 'Interview Scheduled',
        updatedAt: new Date().toISOString(),
      };
      saveApplications(apps);
      if (leader) {
        createNotification(leader.id, 'Leader', 'Interview Confirmed', `${user.name} confirmed interview for ${group.name}`);
      }
      toast.success('Interview confirmed!');
      navigate('/mother/applications');
    }
  };

  if (!application || !group) {
    return (
      <AppLayout title="Application" showBack>
        <p className="text-center text-muted-foreground py-8">Application not found</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Application Details" showBack>
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-4 border border-border">
          <div className="flex justify-between items-start mb-3">
            <h2 className="text-lg font-bold">{group.name}</h2>
            <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock size={16} className="text-primary" />
              {group.meetingTime} • {group.meetingFrequency}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} className="text-primary" />
              {group.meetingLocation}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <User size={16} className="text-primary" />
              Leader: {leader?.fullName}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-border">
          <h3 className="font-semibold mb-3">Application Timeline</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="text-sm font-medium">Application Submitted</p>
                <p className="text-xs text-muted-foreground">{new Date(application.applicationDate).toLocaleDateString()}</p>
              </div>
            </div>
            {application.status !== 'Pending' && (
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <p className="text-sm font-medium">Interview {application.interviewConfirmedByMother ? 'Confirmed' : 'Proposed'}</p>
                  {application.interviewTimeSlot && (
                    <p className="text-xs text-muted-foreground">{application.interviewTimeSlot}</p>
                  )}
                </div>
              </div>
            )}
            {application.status === 'Accepted' && (
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2" />
                <div>
                  <p className="text-sm font-medium">Accepted</p>
                  <p className="text-xs text-muted-foreground">{application.acceptedDate && new Date(application.acceptedDate).toLocaleDateString()}</p>
                </div>
              </div>
            )}
            {application.status === 'Active' && (
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500 mt-2" />
                <div>
                  <p className="text-sm font-medium">Active Participant</p>
                  <p className="text-xs text-muted-foreground">{application.activatedDate && new Date(application.activatedDate).toLocaleDateString()}</p>
                </div>
              </div>
            )}
            {application.status === 'Rejected' && (
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500 mt-2" />
                <div>
                  <p className="text-sm font-medium">Not Selected</p>
                  {application.rejectionReason && (
                    <p className="text-xs text-muted-foreground mt-1">{application.rejectionReason}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {application.status === 'Pending' && application.proposedTimeSlots.length > 0 && !application.interviewConfirmedByMother && (
          <div className="bg-white rounded-2xl p-4 border border-border">
            <h3 className="font-semibold mb-3">Select Interview Time</h3>
            <p className="text-sm text-muted-foreground mb-4">The leader proposed these time slots:</p>
            <div className="space-y-2">
              {application.proposedTimeSlots.map((slot, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  onClick={() => handleConfirmInterview(slot)}
                  className="w-full justify-start h-12 rounded-xl"
                >
                  <Calendar size={16} className="mr-2 text-primary" />
                  {slot}
                </Button>
              ))}
            </div>
          </div>
        )}

        {application.status === 'Accepted' && (
          <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
            <p className="text-sm text-green-800 font-medium">Congratulations!</p>
            <p className="text-sm text-green-700 mt-1">You've been accepted into this group. The leader will activate you as a participant after your first meeting.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}