import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { ChevronRight, AlertCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from '@/components/Toast';

export function ConsentManager() {
  const consentInstitutions = useStore((state) => state.consentInstitutions);
  const updateConsent = useStore((state) => state.updateConsent);
  const revokeConsent = useStore((state) => state.revokeConsent);
  const pendingRequests = useStore((state) => state.pendingRequests);
  const approvePendingRequest = useStore((state) => state.approvePendingRequest);
  const rejectPendingRequest = useStore((state) => state.rejectPendingRequest);

  const [manageModal, setManageModal] = useState<string | null>(null);
  const [revokeDialog, setRevokeDialog] = useState<string | null>(null);
  const [reviewModal, setReviewModal] = useState(false);
  const [pendingFields, setPendingFields] = useState(
    pendingRequests[0]?.fields || []
  );

  const handleManageAccess = (institutionId: string) => {
    setManageModal(institutionId);
  };

  const handleToggleField = (institutionId: string, fieldIndex: number) => {
    const institution = consentInstitutions.find((i) => i.id === institutionId);
    if (!institution) return;

    const updatedFields = institution.fields.map((field, index) =>
      index === fieldIndex ? { ...field, enabled: !field.enabled } : field
    );

    updateConsent(institutionId, updatedFields);
  };

  const handleSaveConsent = () => {
    toast.success('Consent preferences saved successfully');
    setManageModal(null);
  };

  const handleRevokeAll = (institutionId: string) => {
    setRevokeDialog(institutionId);
  };

  const confirmRevoke = () => {
    if (revokeDialog) {
      revokeConsent(revokeDialog);
      toast.success('All access revoked successfully');
      setRevokeDialog(null);
      setManageModal(null);
    }
  };

  const handleReviewRequest = () => {
    setReviewModal(true);
  };

  const handleTogglePendingField = (index: number) => {
    setPendingFields((prev: any) =>
      prev.map((field: any, i: number) =>
        i === index ? { ...field, approved: !field.approved } : field
      )
    );
  };

  const handleApproveRequest = () => {
    const approvedFieldNames = pendingFields
      .filter((f: any) => f.approved)
      .map((f: any) => f.name);

    approvePendingRequest(pendingRequests[0].id, approvedFieldNames);
    toast.success(
      `Consent granted for ${pendingRequests[0].institution} — ${approvedFieldNames.length} fields shared`
    );
    setReviewModal(false);
  };

  const handleRejectRequest = () => {
    rejectPendingRequest(pendingRequests[0].id);
    toast.error('Request rejected');
    setReviewModal(false);
  };

  const manageInstitution = consentInstitutions.find(
    (i) => i.id === manageModal
  );
  const approvedCount = pendingFields.filter((f: any) => f.approved).length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {pendingRequests.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/50 rounded-lg p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-semibold text-white">
                  New Request
                </h3>
              </div>
              <p className="text-amber-200">
                {pendingRequests[0].institution} requesting access to{' '}
                {pendingRequests[0].fields.length} fields
              </p>
            </div>
            <Button
              onClick={handleReviewRequest}
              className="bg-amber-600 hover:bg-amber-700 flex items-center gap-2"
            >
              Review & Decide
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-white mb-4">
          Connected Institutions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {consentInstitutions.map((institution) => {
            const enabledCount = institution.fields.filter(
              (f) => f.enabled
            ).length;
            return (
              <div
                key={institution.id}
                className="bg-slate-900 border border-slate-800 rounded-lg p-6"
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {institution.name}
                </h3>
                <div className="space-y-1 mb-4 text-sm">
                  <div className="text-slate-400">
                    Connected: {institution.connectedDate}
                  </div>
                  <div className="text-slate-400">
                    {enabledCount} fields accessible
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => handleManageAccess(institution.id)}
                  className="w-full flex items-center justify-center gap-2"
                >
                  Manage Access
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog open={reviewModal} onOpenChange={setReviewModal}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Review Data Access Request
            </DialogTitle>
            <p className="text-slate-400">
              {pendingRequests[0]?.institution} is requesting access to the
              following fields. Choose what to share.
            </p>
          </DialogHeader>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {pendingFields.map((field: any, index: number) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-slate-800 rounded-lg border border-slate-700"
              >
                <Switch
                  checked={field.approved}
                  onCheckedChange={() => handleTogglePendingField(index)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="text-white font-medium mb-1">
                    {field.name}
                  </div>
                  <div className="text-sm text-slate-400">{field.purpose}</div>
                </div>
              </div>
            ))}
          </div>

          <DialogFooter className="gap-2">
            <Button variant="destructive" onClick={handleRejectRequest}>
              Reject All
            </Button>
            <Button
              onClick={handleApproveRequest}
              className="bg-blue-600 hover:bg-blue-700"
              disabled={approvedCount === 0}
            >
              Approve Selected ({approvedCount})
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={manageModal !== null}
        onOpenChange={() => setManageModal(null)}
      >
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Manage Access - {manageInstitution?.name}
            </DialogTitle>
            <p className="text-slate-400">
              Control what data this institution can access. Changes take effect
              immediately.
            </p>
          </DialogHeader>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {manageInstitution?.fields.map((field, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-slate-800 rounded-lg border border-slate-700"
              >
                <Switch
                  checked={field.enabled}
                  onCheckedChange={() =>
                    handleToggleField(manageInstitution.id, index)
                  }
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="text-white font-medium mb-1">
                    {field.name}
                  </div>
                  <div className="text-sm text-slate-400">{field.purpose}</div>
                </div>
              </div>
            ))}
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="destructive"
              onClick={() => manageModal && handleRevokeAll(manageModal)}
            >
              Revoke All
            </Button>
            <Button
              onClick={handleSaveConsent}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Save Consent
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={revokeDialog !== null}
        onOpenChange={() => setRevokeDialog(null)}
      >
        <AlertDialogContent className="bg-slate-900 border-slate-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Revoke All Access?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              This will permanently remove all data access for{' '}
              {
                consentInstitutions.find((i) => i.id === revokeDialog)?.name
              }
              . They will need to request access again if needed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800 text-white border-slate-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmRevoke}
              className="bg-red-600 hover:bg-red-700"
            >
              Revoke Access
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
