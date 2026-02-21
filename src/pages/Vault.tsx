import { useState } from 'react';
import { Edit, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/Toast';

export function Vault() {
  const vaultData = useStore((state) => state.vaultData);
  const updateVaultData = useStore((state) => state.updateVaultData);
  const [editModal, setEditModal] = useState<string | null>(null);
  const [showAadhaar, setShowAadhaar] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [formData, setFormData] = useState(vaultData);

  const handleEdit = (section: string) => {
    setFormData(vaultData);
    setEditModal(section);
  };

  const handleSave = () => {
    updateVaultData(formData);
    toast.success('Vault data updated successfully');
    setEditModal(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-400" />
            <div>
              <div className="text-white font-semibold">KYC Verified — 12 January 2024</div>
              <div className="text-green-400 text-sm">Trust Score: 98/100</div>
            </div>
          </div>
          <div className="w-full md:w-64">
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: '98%' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Personal Information</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit('personal')}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-slate-400 mb-1">Full Name</div>
            <div className="text-white font-medium">{vaultData.name}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Date of Birth</div>
            <div className="text-white font-medium">{vaultData.dob}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Gender</div>
            <div className="text-white font-medium">{vaultData.gender}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Nationality</div>
            <div className="text-white font-medium">{vaultData.nationality}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Marital Status</div>
            <div className="text-white font-medium">{vaultData.maritalStatus}</div>
          </div>
        </div>
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/50 rounded-full text-green-400 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          Verified
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Contact Details</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit('contact')}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-slate-400 mb-1">Mobile Number</div>
            <div className="text-white font-medium">{vaultData.mobile}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Email Address</div>
            <div className="text-white font-medium">{vaultData.email}</div>
          </div>
          <div className="md:col-span-2">
            <div className="text-sm text-slate-400 mb-1">Current Address</div>
            <div className="text-white font-medium">{vaultData.currentAddress}</div>
          </div>
          <div className="md:col-span-2">
            <div className="text-sm text-slate-400 mb-1">Permanent Address</div>
            <div className="text-white font-medium">{vaultData.permanentAddress}</div>
          </div>
        </div>
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/50 rounded-full text-green-400 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          Verified
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Identity Documents</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit('identity')}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-slate-400 mb-1">Aadhaar Number</div>
            <div className="flex items-center gap-2">
              <div className="text-white font-medium font-mono">
                {showAadhaar ? vaultData.aadhaar : 'XXXX XXXX 4521'}
              </div>
              <button
                onClick={() => setShowAadhaar(!showAadhaar)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {showAadhaar ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/50 rounded text-green-400 text-xs">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">PAN Card</div>
            <div className="text-white font-medium font-mono">{vaultData.pan}</div>
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/50 rounded text-green-400 text-xs">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Passport</div>
            <div className="text-white font-medium font-mono">{vaultData.passport}</div>
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/50 rounded text-green-400 text-xs">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Voter ID</div>
            <div className="text-white font-medium font-mono">{vaultData.voterId}</div>
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/50 rounded text-green-400 text-xs">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Financial Information</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit('financial')}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-slate-400 mb-1">Bank Name</div>
            <div className="text-white font-medium">{vaultData.bank}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Account Number</div>
            <div className="flex items-center gap-2">
              <div className="text-white font-medium font-mono">
                {showAccount ? vaultData.accountNumber : 'XXXXXXXX3456'}
              </div>
              <button
                onClick={() => setShowAccount(!showAccount)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {showAccount ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">IFSC Code</div>
            <div className="text-white font-medium font-mono">{vaultData.ifsc}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Annual Income</div>
            <div className="text-white font-medium">{vaultData.income}</div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Occupation</div>
            <div className="text-white font-medium">{vaultData.occupation}</div>
          </div>
        </div>
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/50 rounded-full text-green-400 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          Verified
        </div>
      </div>

      <Dialog open={editModal === 'personal'} onOpenChange={() => setEditModal(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Edit Personal Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Date of Birth</Label>
              <Input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Gender</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData({ ...formData, gender: value })}
              >
                <SelectTrigger className="bg-slate-800 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Marital Status</Label>
              <Select
                value={formData.maritalStatus}
                onValueChange={(value) => setFormData({ ...formData, maritalStatus: value })}
              >
                <SelectTrigger className="bg-slate-800 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Single">Single</SelectItem>
                  <SelectItem value="Married">Married</SelectItem>
                  <SelectItem value="Divorced">Divorced</SelectItem>
                  <SelectItem value="Widowed">Widowed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editModal === 'contact'} onOpenChange={() => setEditModal(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Edit Contact Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Mobile Number</Label>
              <Input
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Current Address</Label>
              <Textarea
                value={formData.currentAddress}
                onChange={(e) => setFormData({ ...formData, currentAddress: e.target.value })}
                className="bg-slate-800 border-slate-700"
                rows={3}
              />
            </div>
            <div>
              <Label>Permanent Address</Label>
              <Textarea
                value={formData.permanentAddress}
                onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
                className="bg-slate-800 border-slate-700"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editModal === 'identity'} onOpenChange={() => setEditModal(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Edit Identity Documents</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Aadhaar Number</Label>
              <Input
                value={formData.aadhaar}
                onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>PAN Card</Label>
              <Input
                value={formData.pan}
                onChange={(e) => setFormData({ ...formData, pan: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Passport</Label>
              <Input
                value={formData.passport}
                onChange={(e) => setFormData({ ...formData, passport: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Voter ID</Label>
              <Input
                value={formData.voterId}
                onChange={(e) => setFormData({ ...formData, voterId: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editModal === 'financial'} onOpenChange={() => setEditModal(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Edit Financial Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Bank Name</Label>
              <Input
                value={formData.bank}
                onChange={(e) => setFormData({ ...formData, bank: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Account Number</Label>
              <Input
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>IFSC Code</Label>
              <Input
                value={formData.ifsc}
                onChange={(e) => setFormData({ ...formData, ifsc: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
            <div>
              <Label>Annual Income</Label>
              <Select
                value={formData.income}
                onValueChange={(value) => setFormData({ ...formData, income: value })}
              >
                <SelectTrigger className="bg-slate-800 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Below ₹5L">Below ₹5L</SelectItem>
                  <SelectItem value="₹5L–₹10L">₹5L–₹10L</SelectItem>
                  <SelectItem value="₹10L–₹20L">₹10L–₹20L</SelectItem>
                  <SelectItem value="Above ₹20L">Above ₹20L</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Occupation</Label>
              <Input
                value={formData.occupation}
                onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                className="bg-slate-800 border-slate-700"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
