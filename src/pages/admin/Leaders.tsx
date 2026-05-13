import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getLeaders, saveLeaders, getGroupsByLeader } from '@/lib/data';
import { Phone, Mail, BookOpen, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminLeaders() {
  const [leaders, setLeaders] = useState(getLeaders());

  const handleApprove = (id: string) => {
    const all = getLeaders();
    const idx = all.findIndex(l => l.id === id);
    if (idx >= 0) {
      all[idx].leaderStatus = 'Active';
      all[idx].approvedByAdmin = true;
      all[idx].updatedAt = new Date().toISOString();
      saveLeaders(all);
      setLeaders([...all]);
      toast.success('Leader approved');
    }
  };

  const handleDeactivate = (id: string) => {
    const all = getLeaders();
    const idx = all.findIndex(l => l.id === id);
    if (idx >= 0) {
      all[idx].leaderStatus = all[idx].leaderStatus === 'Active' ? 'Inactive' : 'Active';
      all[idx].updatedAt = new Date().toISOString();
      saveLeaders(all);
      setLeaders([...all]);
      toast.success('Leader status updated');
    }
  };

  return (
    <AppLayout title="Leaders">
      <div className="space-y-4">
        <div className="space-y-3">
          {leaders.map(leader => {
            const groupCount = getGroupsByLeader(leader.id).length;
            return (
              <div key={leader.id} className="bg-white rounded-2xl p-4 border border-border shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-sm">{leader.fullName}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <BookOpen size={12} />
                      {groupCount} group{groupCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <Badge className={
                    leader.leaderStatus === 'Active' ? 'bg-green-100 text-green-800' :
                    leader.leaderStatus === 'Pending Approval' ? 'bg-amber-100 text-amber-800' :
                    'bg-gray-100 text-gray-800'
                  }>
                    {leader.leaderStatus}
                  </Badge>
                </div>
                <div className="space-y-1.5 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-primary" />
                    {leader.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-primary" />
                    {leader.phone}
                  </div>
                </div>
                <div className="flex gap-2 pt-3 border-t border-border">
                  {leader.leaderStatus === 'Pending Approval' && (
                    <Button onClick={() => handleApprove(leader.id)} size="sm" className="flex-1 rounded-lg h-9 bg-green-600 hover:bg-green-700">
                      <CheckCircle size={14} className="mr-1" />
                      Approve
                    </Button>
                  )}
                  {leader.leaderStatus === 'Active' && (
                    <Button onClick={() => handleDeactivate(leader.id)} variant="outline" size="sm" className="flex-1 rounded-lg h-9 border-red-300 text-red-600 hover:bg-red-50">
                      <XCircle size={14} className="mr-1" />
                      Deactivate
                    </Button>
                  )}
                  {leader.leaderStatus === 'Inactive' && (
                    <Button onClick={() => handleDeactivate(leader.id)} size="sm" className="flex-1 rounded-lg h-9">
                      <CheckCircle size={14} className="mr-1" />
                      Reactivate
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}