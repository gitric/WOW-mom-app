import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Badge } from '@/components/ui/badge';
import { getApplicationsByMother, getGroupById } from '@/lib/data';
import { useAuth } from '@/context/AuthContext';
import { Clock, MapPin, ChevronRight } from 'lucide-react';

export default function MotherApplications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const applications = user ? getApplicationsByMother(user.id) : [];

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

  return (
    <AppLayout title="My Applications">
      <div className="space-y-3">
        {applications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">You haven't applied to any groups yet.</p>
            <button 
              onClick={() => navigate('/mother/groups')}
              className="text-primary font-medium text-sm"
            >
              Browse Groups
            </button>
          </div>
        ) : (
          applications.map(app => {
            const group = getGroupById(app.groupId);
            if (!group) return null;
            return (
              <div
                key={app.id}
                onClick={() => navigate(`/mother/applications/${app.id}`)}
                className="bg-white rounded-2xl p-4 border border-border shadow-sm active:scale-[0.98] transition-transform"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-foreground">{group.name}</h3>
                  <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Clock size={14} className="text-primary" />
                    {group.meetingTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} className="text-primary" />
                    {group.meetingLocation.split(',')[0]}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-xs text-muted-foreground">
                    Applied {new Date(app.applicationDate).toLocaleDateString()}
                  </span>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </AppLayout>
  );
}