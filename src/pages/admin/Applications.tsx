import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { getApplications, getMotherById, getGroupById, getLeaderById } from '@/lib/data';
import { Search, Users, Clock, MapPin, User } from 'lucide-react';

export default function AdminApplications() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const applications = getApplications();

  const statusFilters = ['All', 'Pending', 'Interview Scheduled', 'Accepted', 'Rejected', 'Active'];

  const filtered = applications.filter(app => {
    const mother = getMotherById(app.motherId);
    const group = getGroupById(app.groupId);
    const matchesSearch = 
      mother?.fullName.toLowerCase().includes(search.toLowerCase()) ||
      group?.name.toLowerCase().includes(search.toLowerCase()) ||
      false;
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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

  const stats = {
    Pending: applications.filter(a => a.status === 'Pending').length,
    'Interview Scheduled': applications.filter(a => a.status === 'Interview Scheduled').length,
    Accepted: applications.filter(a => a.status === 'Accepted').length,
    Rejected: applications.filter(a => a.status === 'Rejected').length,
    Active: applications.filter(a => a.status === 'Active').length,
  };

  return (
    <AppLayout title="Applications Pipeline">
      <div className="space-y-4">
        <div className="grid grid-cols-5 gap-2">
          {(['Pending', 'Interview Scheduled', 'Accepted', 'Rejected', 'Active'] as const).map(status => (
            <div key={status} className="bg-white rounded-xl p-2 border border-border text-center">
              <p className="text-lg font-bold">{stats[status]}</p>
              <p className="text-[9px] text-muted-foreground leading-tight">{status}</p>
            </div>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by mother or group..."
            className="pl-10 h-12 rounded-xl"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {statusFilters.map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                statusFilter === status ? 'bg-primary text-primary-foreground' : 'bg-white border border-border text-muted-foreground'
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
            const leader = group ? getLeaderById(group.leaderId) : null;
            if (!mother || !group) return null;
            return (
              <div key={app.id} className="bg-white rounded-2xl p-4 border border-border shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-sm">{mother.fullName}</h3>
                    <p className="text-xs text-muted-foreground">{group.name}</p>
                  </div>
                  <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                </div>
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-primary" />
                    Leader: {leader?.fullName || 'Unknown'}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    {group.meetingLocation.split(',')[0]}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-primary" />
                    Applied {new Date(app.applicationDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-primary" />
                    {mother.numberOfChildren} children
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}