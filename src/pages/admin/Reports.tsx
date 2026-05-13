import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMothers, getGroups, getLeaders, getApplications, getActiveMemberCount } from '@/lib/data';
import { Users, MapPin, Clock, Baby, TrendingUp, Calendar } from 'lucide-react';

export default function AdminReports() {
  const mothers = getMothers();
  const groups = getGroups();
  const leaders = getLeaders();
  const applications = getApplications();

  const timeDistribution = {
    Morning: mothers.filter(m => m.preferredMeetingTimes.some(t => t.includes('Morning'))).length,
    Afternoon: mothers.filter(m => m.preferredMeetingTimes.some(t => t.includes('Afternoon'))).length,
    Evening: mothers.filter(m => m.preferredMeetingTimes.some(t => t.includes('Afternoon'))).length,
  };

  const locationDistribution: Record<string, number> = {};
  mothers.forEach(m => {
    m.preferredLocations.forEach(loc => {
      locationDistribution[loc] = (locationDistribution[loc] || 0) + 1;
    });
  });

  const childrenStats = {
    total: mothers.reduce((sum, m) => sum + m.numberOfChildren, 0),
    avg: mothers.length > 0 ? (mothers.reduce((sum, m) => sum + m.numberOfChildren, 0) / mothers.length).toFixed(1) : '0',
  };

  const groupCapacityData = groups.map(g => ({
    name: g.name,
    capacity: g.maxCapacity,
    active: getActiveMemberCount(g.id),
    utilization: Math.round((getActiveMemberCount(g.id) / g.maxCapacity) * 100),
  }));

  return (
    <AppLayout title="Reports">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mb-2">
                <Baby size={18} className="text-rose-700" />
              </div>
              <p className="text-2xl font-bold">{childrenStats.total}</p>
              <p className="text-xs text-muted-foreground">Total Children</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                <Users size={18} className="text-blue-700" />
              </div>
              <p className="text-2xl font-bold">{childrenStats.avg}</p>
              <p className="text-xs text-muted-foreground">Avg Children/Mother</p>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-2xl border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Clock size={16} className="text-primary" />
              Preferred Meeting Times
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(timeDistribution).map(([time, count]) => (
              <div key={time}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{time}</span>
                  <span className="font-medium">{count} mothers</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${mothers.length > 0 ? (count / mothers.length) * 100 : 0}%` }} 
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              Preferred Locations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(locationDistribution).map(([loc, count]) => (
              <div key={loc}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="truncate max-w-[200px]">{loc}</span>
                  <span className="font-medium">{count} mothers</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full" 
                    style={{ width: `${mothers.length > 0 ? (count / mothers.length) * 100 : 0}%` }} 
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp size={16} className="text-primary" />
              Group Capacity Utilization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {groupCapacityData.map(g => (
              <div key={g.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="truncate max-w-[200px]">{g.name}</span>
                  <span className="font-medium">{g.active}/{g.capacity} ({g.utilization}%)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${g.utilization >= 100 ? 'bg-red-500' : g.utilization >= 80 ? 'bg-amber-500' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(g.utilization, 100)}%` }} 
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}