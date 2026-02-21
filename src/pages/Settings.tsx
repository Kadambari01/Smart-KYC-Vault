import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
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

export function Settings() {
  const vaultData = useStore((state) => state.vaultData);
  const updateVaultData = useStore((state) => state.updateVaultData);
  const settings = useStore((state) => state.settings);
  const updateSettings = useStore((state) => state.updateSettings);

  const [name, setName] = useState(vaultData.name);
  const [email, setEmail] = useState(vaultData.email);
  const [mobile, setMobile] = useState(vaultData.mobile);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [deleteDialog, setDeleteDialog] = useState(false);

  const handleSaveProfile = () => {
    updateVaultData({ name, email, mobile });
    toast.success('Profile updated successfully');
  };

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    toast.success('Password changed successfully');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleDeleteAccount = () => {
    toast.info('Account deletion requested');
    setDeleteDialog(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">Profile Information</h2>
        <div className="space-y-4 mb-6">
          <div>
            <Label className="text-white mb-2 block">Full Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Email Address</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Mobile Number</Label>
            <Input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>
        </div>

        <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-700">
          Save Changes
        </Button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">Change Password</h2>
        <div className="space-y-4 mb-6">
          <div>
            <Label className="text-white mb-2 block">Current Password</Label>
            <Input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
              placeholder="Enter current password"
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">New Password</Label>
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Confirm New Password</Label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <Button onClick={handleChangePassword} className="bg-blue-600 hover:bg-blue-700">
          Update Password
        </Button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-6">Security Preferences</h2>
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="text-white font-medium mb-1">
                Two-Factor Authentication
              </div>
              <div className="text-sm text-slate-400">
                Add an extra layer of security to your account
              </div>
            </div>
            <Switch
              checked={settings.twoFactor}
              onCheckedChange={(checked) => {
                updateSettings({ twoFactor: checked });
                toast.success(
                  checked
                    ? 'Two-factor authentication enabled'
                    : 'Two-factor authentication disabled'
                );
              }}
            />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="text-white font-medium mb-1">Email Alerts</div>
              <div className="text-sm text-slate-400">
                Receive notifications when your data is accessed
              </div>
            </div>
            <Switch
              checked={settings.emailAlerts}
              onCheckedChange={(checked) => {
                updateSettings({ emailAlerts: checked });
                toast.success(
                  checked ? 'Email alerts enabled' : 'Email alerts disabled'
                );
              }}
            />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="text-white font-medium mb-1">Auto-Lock Vault</div>
              <div className="text-sm text-slate-400">
                Automatically lock your vault after 10 minutes of inactivity
              </div>
            </div>
            <Switch
              checked={settings.autoLock}
              onCheckedChange={(checked) => {
                updateSettings({ autoLock: checked });
                toast.success(checked ? 'Auto-lock enabled' : 'Auto-lock disabled');
              }}
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-red-500/50 rounded-lg p-6">
        <h2 className="text-xl font-bold text-red-400 mb-3">Danger Zone</h2>
        <p className="text-slate-400 mb-4 text-sm">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <Button
          variant="destructive"
          onClick={() => setDeleteDialog(true)}
          className="bg-red-600 hover:bg-red-700"
        >
          Delete Account
        </Button>
      </div>

      <AlertDialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <AlertDialogContent className="bg-slate-900 border-slate-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Delete Account?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              This action cannot be undone. This will permanently delete your account
              and remove all your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800 text-white border-slate-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAccount}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
