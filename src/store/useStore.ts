import { create } from 'zustand';

interface VaultData {
  name: string;
  dob: string;
  gender: string;
  nationality: string;
  maritalStatus: string;
  mobile: string;
  email: string;
  currentAddress: string;
  permanentAddress: string;
  city: string;
  state: string;
  pincode: string;
  aadhaar: string;
  pan: string;
  passport: string;
  voterId: string;
  bank: string;
  accountNumber: string;
  ifsc: string;
  income: string;
  occupation: string;
}

interface ConsentInstitution {
  id: string;
  name: string;
  connectedDate: string;
  fields: {
    name: string;
    enabled: boolean;
    purpose: string;
  }[];
}

interface AuditEntry {
  id: string;
  date: string;
  institution: string;
  fieldsShared: number;
  purpose: string;
  status: 'shared' | 'blocked';
  fields: string[];
}

interface Settings {
  twoFactor: boolean;
  emailAlerts: boolean;
  autoLock: boolean;
}

interface Store {
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  vaultData: VaultData;
  consentInstitutions: ConsentInstitution[];
  auditTrail: AuditEntry[];
  settings: Settings;
  pendingRequests: any[];
  login: () => void;
  logout: () => void;
  completeOnboarding: () => void;
  updateVaultData: (data: Partial<VaultData>) => void;
  updateConsent: (institutionId: string, fields: any[]) => void;
  addConsentInstitution: (institution: ConsentInstitution) => void;
  revokeConsent: (institutionId: string) => void;
  addAuditEntry: (entry: AuditEntry) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  approvePendingRequest: (requestId: string, approvedFields: string[]) => void;
  rejectPendingRequest: (requestId: string) => void;
}

const defaultVaultData: VaultData = {
  name: 'Kadambari Anand',
  dob: '2004-02-29',
  gender: 'Female',
  nationality: 'Indian',
  maritalStatus: 'Single',
  mobile: '9999999999',
  email: 'kadambari@email.com',
  currentAddress: '42, MG Road, Hyderabad, Telangana',
  permanentAddress: '12, Civil Lines, Medchal, Hyderabad – 503310',
  city: 'Hyderabad',
  state: 'Telangana',
  pincode: '500001',
  aadhaar: '1234 5678 4521',
  pan: 'ABCDE1234F',
  passport: 'N1234567',
  voterId: 'XYZ1234567',
  bank: 'SBI',
  accountNumber: 'XXXXXXXX3456',
  ifsc: 'SBIN0001234',
  income: '₹5L–₹10L',
  occupation: 'Software Engineer',
};

const loadFromLocalStorage = () => {
  try {
    const stored = localStorage.getItem('kycVaultStore');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const initialState = loadFromLocalStorage() || {
  isAuthenticated: false,
  hasSeenOnboarding: false,
  vaultData: defaultVaultData,
  consentInstitutions: [
    {
      id: 'hdfc',
      name: 'HDFC Bank',
      connectedDate: '15 Feb 2024',
      fields: [
        { name: 'Full Name', enabled: true, purpose: 'Account identification' },
        { name: 'DOB', enabled: true, purpose: 'Age verification' },
        { name: 'Mobile', enabled: true, purpose: 'Contact & alerts' },
        { name: 'PAN', enabled: true, purpose: 'Tax compliance' },
        { name: 'Current Address', enabled: true, purpose: 'KYC compliance' },
        { name: 'Passport', enabled: false, purpose: 'Additional ID' },
        { name: 'Bank Account', enabled: false, purpose: 'Link accounts' },
        { name: 'Voter ID', enabled: false, purpose: 'Address proof' },
      ],
    },
    {
      id: 'delhi-uni',
      name: 'Delhi University',
      connectedDate: '3 Jan 2024',
      fields: [
        { name: 'Full Name', enabled: true, purpose: 'Student identification' },
        { name: 'DOB', enabled: true, purpose: 'Age verification' },
        { name: 'Email', enabled: true, purpose: 'Communication' },
        { name: 'Current Address', enabled: true, purpose: 'Correspondence' },
        { name: 'Mobile', enabled: false, purpose: 'Contact' },
        { name: 'Aadhaar', enabled: false, purpose: 'Identity proof' },
      ],
    },
  ],
  auditTrail: [
    {
      id: '1',
      date: '18 Feb 2024, 10:32 AM',
      institution: 'HDFC Bank',
      fieldsShared: 8,
      purpose: 'Account Opening',
      status: 'shared',
      fields: ['Full Name', 'DOB', 'Mobile', 'Email', 'Aadhaar', 'PAN', 'Current Address', 'City'],
    },
    {
      id: '2',
      date: '15 Feb 2024, 3:15 PM',
      institution: 'Delhi University',
      fieldsShared: 5,
      purpose: 'Admission Application',
      status: 'shared',
      fields: ['Full Name', 'DOB', 'Email', 'Current Address', 'Mobile'],
    },
    {
      id: '3',
      date: '10 Jan 2024, 9:00 AM',
      institution: 'Income Tax Dept',
      fieldsShared: 3,
      purpose: 'PAN Verification',
      status: 'shared',
      fields: ['Full Name', 'PAN', 'DOB'],
    },
    {
      id: '4',
      date: '05 Jan 2024, 2:45 PM',
      institution: 'Unknown Portal',
      fieldsShared: 12,
      purpose: 'Unknown',
      status: 'blocked',
      fields: [],
    },
  ],
  settings: {
    twoFactor: false,
    emailAlerts: true,
    autoLock: true,
  },
  pendingRequests: [
    {
      id: 'lic-request',
      institution: 'LIC Housing Finance',
      date: '2 hours ago',
      fields: [
        { name: 'Full Name', purpose: 'Loan applicant identification', approved: true },
        { name: 'DOB', purpose: 'Age eligibility check', approved: true },
        { name: 'Current Address', purpose: 'Property location verification', approved: true },
        { name: 'PAN', purpose: 'Tax compliance check', approved: true },
        { name: 'Annual Income', purpose: 'Loan eligibility', approved: true },
        { name: 'Bank Account', purpose: 'EMI deduction setup', approved: false },
        { name: 'Passport', purpose: 'Additional ID proof', approved: false },
        { name: 'Voter ID', purpose: 'Address proof', approved: false },
      ],
    },
  ],
};

export const useStore = create<Store>((set) => ({
  ...initialState,
  login: () => {
    set({ isAuthenticated: true });
    saveToLocalStorage();
  },
  logout: () => {
    set({ isAuthenticated: false });
    saveToLocalStorage();
  },
  completeOnboarding: () => {
    set({ hasSeenOnboarding: true });
    saveToLocalStorage();
  },
  updateVaultData: (data) => {
    set((state) => ({
      vaultData: { ...state.vaultData, ...data },
    }));
    saveToLocalStorage();
  },
  updateConsent: (institutionId, fields) => {
    set((state) => ({
      consentInstitutions: state.consentInstitutions.map((inst) =>
        inst.id === institutionId ? { ...inst, fields } : inst
      ),
    }));
    saveToLocalStorage();
  },
  addConsentInstitution: (institution) => {
    set((state) => ({
      consentInstitutions: [...state.consentInstitutions, institution],
    }));
    saveToLocalStorage();
  },
  revokeConsent: (institutionId) => {
    set((state) => ({
      consentInstitutions: state.consentInstitutions.filter((inst) => inst.id !== institutionId),
    }));
    saveToLocalStorage();
  },
  addAuditEntry: (entry) => {
    set((state) => ({
      auditTrail: [entry, ...state.auditTrail],
    }));
    saveToLocalStorage();
  },
  updateSettings: (settings) => {
    set((state) => ({
      settings: { ...state.settings, ...settings },
    }));
    saveToLocalStorage();
  },
  approvePendingRequest: (requestId, approvedFields) => {
    set((state) => {
      const request = state.pendingRequests.find((r) => r.id === requestId);
      if (!request) return state;

      const newAuditEntry: AuditEntry = {
        id: Date.now().toString(),
        date: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
        institution: request.institution,
        fieldsShared: approvedFields.length,
        purpose: 'Data Access Request',
        status: 'shared',
        fields: approvedFields,
      };

      return {
        pendingRequests: state.pendingRequests.filter((r) => r.id !== requestId),
        auditTrail: [newAuditEntry, ...state.auditTrail],
      };
    });
    saveToLocalStorage();
  },
  rejectPendingRequest: (requestId) => {
    set((state) => ({
      pendingRequests: state.pendingRequests.filter((r) => r.id !== requestId),
    }));
    saveToLocalStorage();
  },
}));

function saveToLocalStorage() {
  setTimeout(() => {
    const state = useStore.getState();
    localStorage.setItem('kycVaultStore', JSON.stringify({
      isAuthenticated: state.isAuthenticated,
      hasSeenOnboarding: state.hasSeenOnboarding,
      vaultData: state.vaultData,
      consentInstitutions: state.consentInstitutions,
      auditTrail: state.auditTrail,
      settings: state.settings,
      pendingRequests: state.pendingRequests,
    }));
  }, 0);
}
