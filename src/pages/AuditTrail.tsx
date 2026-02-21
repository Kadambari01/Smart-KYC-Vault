import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Ban, Calendar, Download } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/components/Toast';

export function AuditTrail() {
  const auditTrail = useStore((state) => state.auditTrail);
  const [institutionFilter, setInstitutionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [detailsModal, setDetailsModal] = useState<string | null>(null);

  const filteredAudit = auditTrail.filter((entry) => {
    if (institutionFilter !== 'all' && entry.institution !== institutionFilter) {
      return false;
    }
    if (statusFilter !== 'all' && entry.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const totalEntries = auditTrail.length;
  const approvedEntries = auditTrail.filter((e) => e.status === 'shared').length;
  const blockedEntries = auditTrail.filter((e) => e.status === 'blocked').length;

  const uniqueInstitutions = Array.from(
    new Set(auditTrail.map((e) => e.institution))
  );

  const handleDownloadReport = () => {
    toast.success('Audit report downloaded successfully');
  };

  const selectedEntry = auditTrail.find((e) => e.id === detailsModal);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="text-3xl font-bold text-white mb-1">{totalEntries}</div>
          <div className="text-slate-400 text-sm">Total Entries</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="text-3xl font-bold text-green-400 mb-1">
            {approvedEntries}
          </div>
          <div className="text-slate-400 text-sm">Approved</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="text-3xl font-bold text-red-400 mb-1">
            {blockedEntries}
          </div>
          <div className="text-slate-400 text-sm">Blocked</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="text-sm font-semibold text-white mb-1">
            Last Activity
          </div>
          <div className="text-slate-400 text-sm">2 hours ago</div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-white">Activity Log</h2>
          <div className="flex flex-wrap gap-3">
            <Select value={institutionFilter} onValueChange={setInstitutionFilter}>
              <SelectTrigger className="w-48 bg-slate-800 border-slate-700">
                <SelectValue placeholder="All Institutions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Institutions</SelectItem>
                {uniqueInstitutions.map((institution) => (
                  <SelectItem key={institution} value={institution}>
                    {institution}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 bg-slate-800 border-slate-700">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="shared">Shared</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={handleDownloadReport}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Report
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">
                  Date & Time
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">
                  Institution
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">
                  Fields Shared
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">
                  Purpose
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAudit.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-white">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm">{entry.date}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-white font-medium">{entry.institution}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-white">{entry.fieldsShared} fields</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-slate-400 text-sm">{entry.purpose}</div>
                  </td>
                  <td className="py-4 px-4">
                    {entry.status === 'shared' ? (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/50 rounded-full text-green-400 text-sm">
                        <CheckCircle2 className="w-3 h-3" />
                        Shared
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/50 rounded-full text-red-400 text-sm">
                        <Ban className="w-3 h-3" />
                        Blocked
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setDetailsModal(entry.id)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAudit.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            No entries match the selected filters
          </div>
        )}
      </div>

      <Dialog open={detailsModal !== null} onOpenChange={() => setDetailsModal(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl">Activity Details</DialogTitle>
          </DialogHeader>

          {selectedEntry && (
            <div className="space-y-4">
              <div>
                <div className="text-sm text-slate-400 mb-1">Institution</div>
                <div className="text-white font-medium text-lg">
                  {selectedEntry.institution}
                </div>
              </div>

              <div>
                <div className="text-sm text-slate-400 mb-1">Date & Time</div>
                <div className="text-white">{selectedEntry.date}</div>
              </div>

              <div>
                <div className="text-sm text-slate-400 mb-1">Purpose</div>
                <div className="text-white">{selectedEntry.purpose}</div>
              </div>

              <div>
                <div className="text-sm text-slate-400 mb-1">Status</div>
                {selectedEntry.status === 'shared' ? (
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/50 rounded-full text-green-400">
                    <CheckCircle2 className="w-4 h-4" />
                    Shared
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/50 rounded-full text-red-400">
                    <Ban className="w-4 h-4" />
                    Blocked
                  </div>
                )}
              </div>

              {selectedEntry.fields.length > 0 && (
                <div>
                  <div className="text-sm text-slate-400 mb-2">
                    Fields {selectedEntry.status === 'shared' ? 'Shared' : 'Requested'}
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                    <div className="grid grid-cols-2 gap-2">
                      {selectedEntry.fields.map((field, index) => (
                        <div
                          key={index}
                          className="text-sm text-slate-300 flex items-center gap-2"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {field}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
