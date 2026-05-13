import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { getApplicationById, getMotherById, getGroupById, saveApplications, getApplications, createNotification } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { User, Phone, MapPin, Baby, Clock, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export default function LeaderApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const application = getApplicationById(id || '');
  const mother = application ? getMotherById(application.motherId) : null;
  const group = application ? getGroupById(application.groupId) : null;

  const [proposedSlots, setProposedSlots] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectDialog, setShowRejectDialog] = useState(false);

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

  const handleScheduleInterview = () => {
    if (!application || !mother || !group) return;
    const slots = proposedSlots.split('\n').filter(s => s.trim());
    if (slots.length === 0) {
      toast.error('Please propose at least one time slot');
      return;
    }

    const apps = getApplications();
    const idx = apps.findIndex(a => a.id === application.id);
    if (idx >= 0) {
      apps[idx] = {
        ...apps[idx],
        proposedTimeSlots: slots,
        updatedAt: new Date().toISOString(),
      };
      saveApplications(apps);
      createNotification(mother.id, 'Mother', 'Interview Scheduled', `Please select an interview time for ${group.name}`);
      toast.success('Interview slots sent to mother');
      navigate('/leader/applications');
    }
  };

  const handleAccept = () => {
    if (!application || !mother || !group) return;
    const apps = getApplications();
    const idx = apps.findIndex(a => a.id === application.id);
    if (idx >= 0) {
      apps[idx] = {
        ...apps[idx],
        status: 'Accepted',
        acceptedDate: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      saveApplications(apps);
      createNotification(mother.id, 'Mother', 'Application Accepted', `You've been accepted into ${group.name}!`);
      toast.success('Applicant accepted');
      navigate('/leader/applications');
    }
  };

  const handleReject = () => {
    if (!application || !mother || !group) return;
    const apps = getApplications();
    const idx = apps.findIndex(a => a.id === application.id);
    if (idx >= 0) {
      apps[idx] = {
        ...apps[idx],
        status: 'Rejected',
        rejectionReason: rejectionReason || null,
        updatedAt: new Date().toISOString(),
      };
      saveApplications(apps);
      createNotification(mother.id, 'Mother', 'Application Rejected', `Your application to ${group.name} was not accepted`);
      toast.success('Applicant rejected');
      setShowRejectDialog(false);
      navigate('/leader/applications');
    }
  };

  const handleActivate = () => {
    if (!application || !mother || !group) return;
    const apps = getApplications();
    const idx = apps.findIndex(a => a.id === application.id);
    if (idx >= 0) {
      apps[idx] = {
        ...apps[idx],
        status: 'Active',
        activatedDate: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      saveApplications(apps);
      createNotification(mother.id, 'Mother', 'Activated', `You are now an active participant in ${group.name}`);
      toast.success('Mother activated as participant');
      navigate('/leader/applications');
    }
  };

  if (!application || !mother || !group) {
    return (
      <AppLayout title="Application" showBack>
        <p className="text-center text-muted-foreground py-8">Application not found</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Review Application" showBack>
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <User size={24} className="text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-lg">{mother.fullName}</h2>
              <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone size={16} className="text-primary" />
              {mother.phone}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} className="text-primary" />
              {mother.address}, {mother.zipCode}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Baby size={16} className="text-primary" />
              {mother.numberOfChildren} children (ages: {mother.childrenAges || 'N/A'})
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock size={16} className="text-primary" />
              Preferred: {mother.preferredMeetingTimes.join(', ')}
            </div>
          </div>
        </div>

        {application.status === 'Pending' && (
          <div className="bg-white rounded-2xl p-4 border border-border space-y-4">
            <h3 className="font-semibold">Schedule Interview</h3>
            <p className="text-sm text-muted-foreground">Propose 1-3 time slots (one per line):</p>
            <Textarea
              value={proposedSlots}
              onChange={e => setProposedSlots(e.target.value)}
              placeholder="Monday, Jan 15 at 10:00 AM&#10;Tuesday, Jan 16 at 2:00 PM"
              className="rounded-xl"
              rows={4}
            />
            <Button onClick={handleScheduleInterview} className="w-full h-12 rounded-xl">
              <Calendar size={18} className="mr-2" />
              Send Interview Options
            </Button>
          </div>
        )}

        {application.status === 'Interview Scheduled' && (
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
            <p className="text-sm text-blue-800 font-medium">Interview Scheduled</p>
            <p className="text-sm text-blue-700 mt-1">Mother confirmed: {application.interviewTimeSlot}</p>
            <div className="flex gap-3 mt-4">
              <Button onClick={handleAccept} className="flex-1 h-12 rounded-xl bg-green-600 hover:bg-green-700">Accept</Button>
              <Button onClick={() => setShowRejectDialog(true)} variant="outline" className="flex-1 h-12 rounded-xl border-red-300 text-red-600 hover:bg-red-50">Reject</Button>
            </div>
          </div>
        )}

        {application.status === 'Accepted' && (
          <div className="bg-green-50 rounded-2xl p-4 border border-green-200 space-y-3">
            <p className="text-sm text-green-800 font-medium">Applicant Accepted</p>
            <p className="text-sm text-green-700">Activate this mother once she attends her first meeting.</p>
            <Button onClick={handleActivate} className="w-full h-12 rounded-xl">
              Activate as Participant
            </Button>
          </div>
        )}

        {application.status === 'Active' && (
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200">
            <p className="text-sm text-purple-800 font-medium">Active Participant</p>
            <p className="text-sm text-purple-700">This mother is an active member of your group.</p>
          </div>
        )}

        {application.status === 'Rejected' && (
          <div className="bg-red-50 rounded-2xl p-4 border border-red-200">
            <p className="text-sm text-red-800 font-medium">Application Rejected</p>
            {application.rejectionReason && (
              <p className="text-sm text-red-700 mt-1">Reason: {application.rejectionReason}</p>
            )}
          </div>
        )}
      </div>

      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Reject Application</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-sm text-muted-foreground">Optional: Provide a reason for rejection</p>
            <Textarea
              value={rejectionReason}
              onChange={e => setRejectionReason(e.target.value)}
              placeholder="Reason..."
              className="rounded-xl"
            />
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShowRejectDialog(false)} className="flex-1 rounded-xl">Cancel</Button>
              <Button onClick={handleReject} className="flex-1 rounded-xl bg-red-600 hover:bg-red-700">Reject</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}