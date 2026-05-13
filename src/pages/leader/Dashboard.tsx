import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/context/AuthContext';
import { getGroupsByLeader, getApplicationsByGroup, getActiveMemberCount } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LeaderDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const groups = user ? getGroupsByLeader(user.id) : [];
  
  const allApps = groups.flatMap(g => getApplicationsByGroup(g.id));
  const pendingApps = allApps.filter(a => a.status === 'Pending');
  const interviewApps = allApps.filter(a => a.status === 'Interview Scheduled');
  const activeMembers = groups.reduce((sum, g) => sum + getActiveMemberCount(g.id), 0);

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mb-2">
                <FileText size={18} className="text-amber-700" />
              </div>
              <p className="text-2xl font-bold">{pendingApps.length}</p>
              <p className="text-xs text-muted-foreground">Pending Apps</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                <Clock size={18} className="text-blue-700" />
              </div>
              <p className="text-2xl font-bold">{interviewApps.length}</p>
              <p className="text-xs text-muted-foreground">Interviews</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-2">
                <CheckCircle size={18} className="text-green-700" />
              </div>
              <p className="text-2xl font-bold">{activeMembers}</p>
              <p className="text-xs text-muted-foreground">Active Members</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-2">
                <Users size={18} className="text-purple-700" />
              </div>
              <p className="text-2xl font-bold">{groups.length}</p>
              <p className="text-xs text-muted-foreground">My Groups</p>
            </CardContent>
          </Card>
        </div>

        <h2 className="font-semibold text-lg pt-2">My Groups</h2>
        <div className="space-y-3">
          {groups.map(group => {
            const memberCount = getActiveMemberCount(group.id);
            return (
              <div
                key={group.id}
                onClick={() => navigate('/leader/group')}
                className="bg-white rounded-2xl p-4 border border-border shadow-sm active:scale-[0.98] transition-transform"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{group.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{group.meetingTime} • {group.meetingLocation.split(',')[0]}</p>
                  </div>
                  <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {memberCount}/{group.maxCapacity}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}