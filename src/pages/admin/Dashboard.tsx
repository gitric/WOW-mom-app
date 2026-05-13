import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { getMothers, getGroups, getLeaders, getApplications, getActiveMemberCount } from '@/lib/data';
import { Users, BookOpen, UserCheck, FileText, TrendingUp, Percent } from 'lucide-react';

export default function AdminDashboard() {
  const mothers = getMothers();
  const groups = getGroups();
  const leaders = getLeaders();
  const applications = getApplications();

  const totalCapacity = groups.reduce((sum, g) => sum + g.maxCapacity, 0);
  const totalActive = groups.reduce((sum, g) => sum + getActiveMemberCount(g.id), 0);
  const capacityUtilization = totalCapacity > 0 ? Math.round((totalActive / totalCapacity) * 100) : 0;

  const acceptedApps = applications.filter(a => a.status === 'Accepted' || a.status === 'Active').length;
  const acceptanceRate = applications.length > 0 ? Math.round((acceptedApps / applications.length) * 100) : 0;

  const pendingLeaders = leaders.filter(l => l.leaderStatus === 'Pending Approval').length;

  return (
    <AppLayout title="Admin Dashboard">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mb-2">
                <Users size={18} className="text-rose-700" />
              </div>
              <p className="text-2xl font-bold">{mothers.length}</p>
              <p className="text-xs text-muted-foreground">Total Mothers</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                <BookOpen size={18} className="text-blue-700" />
              </div>
              <p className="text-2xl font-bold">{groups.length}</p>
              <p className="text-xs text-muted-foreground">Total Groups</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-2">
                <UserCheck size={18} className="text-green-700" />
              </div>
              <p className="text-2xl font-bold">{leaders.filter(l => l.leaderStatus === 'Active').length}</p>
              <p className="text-xs text-muted-foreground">Active Leaders</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-2">
                <FileText size={18} className="text-purple-700" />
              </div>
              <p className="text-2xl font-bold">{applications.length}</p>
              <p className="text-xs text-muted-foreground">Applications</p>
            </CardContent>
          </Card>
        </div>

        <h2 className="font-semibold text-lg pt-2">Key Metrics</h2>
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-primary" />
                <span className="font-medium text-sm">Capacity Utilization</span>
              </div>
              <span className="text-lg font-bold">{capacityUtilization}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div className="bg-primary h-2.5 rounded-full" style={{ width: `${capacityUtilization}%` }} />
            </div>
            <p className="text-xs text-muted-foreground mt-2">{totalActive} of {totalCapacity} spots filled</p>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Percent size={18} className="text-green-600" />
                <span className="font-medium text-sm">Acceptance Rate</span>
              </div>
              <span className="text-lg font-bold">{acceptanceRate}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${acceptanceRate}%` }} />
            </div>
            <p className="text-xs text-muted-foreground mt-2">{acceptedApps} accepted of {applications.length} total</p>
          </div>

          {pendingLeaders > 0 && (
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
              <p className="text-sm text-amber-800 font-medium">Pending Leader Approvals</p>
              <p className="text-sm text-amber-700 mt-1">{pendingLeaders} leader{pendingLeaders > 1 ? 's' : ''} waiting for approval</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}