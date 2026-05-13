import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { getGroupsByLeader, getApplicationsByGroup, getMotherById, getGroupById } from '@/lib/data';
import { Users, Clock, ChevronRight } from 'lucide-react';

export default function LeaderApplications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('All');
  const groups = user ? getGroupsByLeader(user.id) : [];
  const groupIds = groups.map(g => g.id);
  const allApps = getApplicationsByGroup(groupIds[0] || '').filter(a => groupIds.includes(a.groupId));
  
  // Get all applications for leader's groups
  const apps = groups.flatMap(g => getApplicationsByGroup(g.id));

  const filtered = filter === 'All' ? apps : apps.filter(a => a.status === filter);

  const statusFilters = ['All', 'Pending', 'Interview Scheduled', 'Accepted', 'Rejected', 'Active'];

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
    <AppLayout title="Applications">
      <div className="space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {statusFilters.map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                filter === status ? 'bg-primary text-primary-foreground' : 'bg-white border border-border text-muted-foreground'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map(app => {
            const mother = getMotherById(app.motherId);
            const group = getGroupById(app.groupId);
            if (!mother || !group) return null;
            return (
              <div
                key={app.id}
                onClick={() => navigate(`/leader/applications/${app.id}`)}
                className="bg-white rounded-2xl p-4 border border-border shadow-sm active:scale-[0.98] transition-transform"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{mother.fullName}</h3>
                    <p className="text-xs text-muted-foreground">{group.name}</p>
                  </div>
                  <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users size={14} className="text-primary" />
                    {mother.numberOfChildren} children
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} className="text-primary" />
                    {new Date(app.applicationDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-end mt-2">
                  <ChevronRight size={16} className="text-muted-foreground" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}