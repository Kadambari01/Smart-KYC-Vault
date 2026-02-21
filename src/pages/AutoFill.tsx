import { useState } from 'react';
import { Building2, GraduationCap, Landmark, Home, CheckCircle2, AlertCircle } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/Toast';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'date' | 'email' | 'tel' | 'textarea' | 'select';
  options?: string[];
  value: string;
  filled?: boolean;
  validated?: boolean;
  validationError?: string;
}

const forms = [
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    subtitle: 'Savings Account Opening',
    icon: Building2,
    fieldsCount: 12,
    complexity: 'High',
    complexityColor: 'red',
  },
  {
    id: 'delhi-uni',
    name: 'Delhi University',
    subtitle: 'Admission Form',
    icon: GraduationCap,
    fieldsCount: 9,
    complexity: 'Medium',
    complexityColor: 'yellow',
  },
  {
    id: 'income-tax',
    name: 'Income Tax Dept',
    subtitle: 'Form 16 Application',
    icon: Landmark,
    fieldsCount: 7,
    complexity: 'Medium',
    complexityColor: 'yellow',
  },
  {
    id: 'lic',
    name: 'LIC Housing Finance',
    subtitle: 'Home Loan Application',
    icon: Home,
    fieldsCount: 14,
    complexity: 'High',
    complexityColor: 'red',
  },
];

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal',
];

export function AutoFill() {
  const vaultData = useStore((state) => state.vaultData);
  const [selectedForm, setSelectedForm] = useState<string | null>(null);
  const [filling, setFilling] = useState(false);
  const [fillingStage, setFillingStage] = useState('');
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [validated, setValidated] = useState(false);

  const getFormFields = (formId: string): FormField[] => {
    const baseFields = [
      { id: 'name', label: 'Full Name', type: 'text' as const, value: '' },
      { id: 'dob', label: 'Date of Birth', type: 'date' as const, value: '' },
      { id: 'mobile', label: 'Mobile Number', type: 'tel' as const, value: '' },
      { id: 'email', label: 'Email', type: 'email' as const, value: '' },
      { id: 'aadhaar', label: 'Aadhaar Number', type: 'text' as const, value: '' },
      { id: 'pan', label: 'PAN Card', type: 'text' as const, value: '' },
      { id: 'address', label: 'Current Address', type: 'textarea' as const, value: '' },
      { id: 'city', label: 'City', type: 'text' as const, value: '' },
      { id: 'state', label: 'State', type: 'select' as const, options: indianStates, value: '' },
      { id: 'pincode', label: 'Pincode', type: 'text' as const, value: '' },
      { id: 'income', label: 'Annual Income', type: 'select' as const, options: ['Below ₹5L', '₹5L–₹10L', '₹10L–₹20L', 'Above ₹20L'], value: '' },
      { id: 'occupation', label: 'Occupation', type: 'text' as const, value: '' },
    ];

    if (formId === 'lic') {
      return [
        ...baseFields,
        { id: 'bank', label: 'Bank Name', type: 'text' as const, value: '' },
        { id: 'accountNumber', label: 'Account Number', type: 'text' as const, value: '' },
      ];
    }

    return baseFields;
  };

  const handleSelectForm = (formId: string) => {
    setSelectedForm(formId);
    setFormFields(getFormFields(formId));
    setValidated(false);
  };

  const handleManualFill = () => {
    setFormFields(formFields.map(field => ({ ...field, value: '', filled: false })));
    setValidated(false);
    toast.info('Form cleared for manual entry');
  };

  const validateField = (field: FormField): { valid: boolean; error?: string } => {
    if (!field.value) return { valid: false, error: 'Required' };

    switch (field.id) {
      case 'pincode':
        if (!/^\d{6}$/.test(field.value)) {
          return { valid: false, error: 'Must be 6 digits' };
        }
        break;
      case 'mobile':
        if (!/^\d{10}$/.test(field.value)) {
          return { valid: false, error: 'Must be 10 digits' };
        }
        break;
      case 'pan':
        if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(field.value)) {
          return { valid: false, error: 'Invalid PAN format' };
        }
        break;
    }

    return { valid: true };
  };

  const handleAutoFill = async () => {
    setFilling(true);
    setFillingStage('scanning');

    await new Promise(resolve => setTimeout(resolve, 800));
    setFillingStage('mapping');

    await new Promise(resolve => setTimeout(resolve, 700));
    setFillingStage('filling');

    const fieldMap: Record<string, string> = {
      name: vaultData.name,
      dob: vaultData.dob,
      mobile: vaultData.mobile,
      email: vaultData.email,
      aadhaar: vaultData.aadhaar,
      pan: vaultData.pan,
      address: vaultData.currentAddress,
      city: vaultData.city,
      state: vaultData.state,
      pincode: vaultData.pincode,
      income: vaultData.income,
      occupation: vaultData.occupation,
      bank: vaultData.bank,
      accountNumber: vaultData.accountNumber,
    };

    for (let i = 0; i < formFields.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 120));
      setFormFields(prev =>
        prev.map((field, index) =>
          index === i
            ? { ...field, value: fieldMap[field.id] || '', filled: true }
            : field
        )
      );
    }

    setFilling(false);
    setFillingStage('');

    setTimeout(() => {
      const validatedFields = formFields.map(field => {
        const validation = validateField({ ...field, value: fieldMap[field.id] || '' });
        return {
          ...field,
          value: fieldMap[field.id] || '',
          filled: true,
          validated: validation.valid,
          validationError: validation.error,
        };
      });
      setFormFields(validatedFields);
      setValidated(true);

      const validCount = validatedFields.filter(f => f.validated).length;
      const totalCount = validatedFields.length;

      if (validCount === totalCount) {
        toast.success(`All ${totalCount} fields filled and validated successfully`);
      } else {
        toast.error(`${totalCount - validCount} validation errors found`);
      }
    }, 500);
  };

  const handleSubmit = () => {
    const allValid = formFields.every(f => validateField(f).valid);
    if (allValid) {
      toast.success('Application saved successfully!');
      const form = forms.find(f => f.id === selectedForm);
      if (form) {
        const addAuditEntry = useStore.getState().addAuditEntry;
        addAuditEntry({
          id: Date.now().toString(),
          date: new Date().toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }),
          institution: form.name,
          fieldsShared: formFields.length,
          purpose: form.subtitle,
          status: 'shared',
          fields: formFields.map(f => f.label),
        });
      }
    } else {
      toast.error('Please fix validation errors before submitting');
    }
  };

  const selectedFormData = forms.find(f => f.id === selectedForm);
  const validCount = formFields.filter(f => f.validated).length;
  const totalCount = formFields.length;
  const errorCount = formFields.filter(f => f.validationError).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-6">
      <div className="space-y-4">
        {forms.map((form) => {
          const Icon = form.icon;
          const isSelected = selectedForm === form.id;
          return (
            <button
              key={form.id}
              onClick={() => handleSelectForm(form.id)}
              className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                isSelected
                  ? 'bg-blue-500/10 border-blue-500 shadow-lg shadow-blue-500/20'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-500/20' : 'bg-slate-800'}`}>
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-blue-400' : 'text-slate-400'}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">{form.name}</h3>
                  <p className="text-slate-400 text-sm mb-2">{form.subtitle}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500">{form.fieldsCount} fields</span>
                    <span className="text-slate-600">•</span>
                    <span
                      className={`px-2 py-0.5 rounded ${
                        form.complexityColor === 'red'
                          ? 'bg-red-500/10 text-red-400'
                          : 'bg-yellow-500/10 text-yellow-400'
                      }`}
                    >
                      {form.complexity}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="min-h-[600px]">
        {!selectedForm ? (
          <div className="h-full flex items-center justify-center bg-slate-900 border-2 border-dashed border-slate-800 rounded-lg">
            <div className="text-center text-slate-500">
              <div className="text-4xl mb-3">←</div>
              <p className="text-lg">Select a form to begin</p>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">{selectedFormData?.name}</h2>
              <p className="text-slate-400">{selectedFormData?.subtitle}</p>
            </div>

            <div className="flex gap-3 mb-6">
              <Button
                variant="outline"
                onClick={handleManualFill}
                disabled={filling}
                className="flex-1"
              >
                Fill Manually
              </Button>
              <Button
                onClick={handleAutoFill}
                disabled={filling}
                className="flex-1 bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200"
              >
                ⚡ Auto-Fill with KYC Vault
              </Button>
            </div>

            {filling && (
              <div className="mb-6 bg-blue-500/10 border border-blue-500/50 rounded-lg p-4 text-center">
                <div className="text-blue-400 font-medium">
                  {fillingStage === 'scanning' && '🔍 Scanning form fields...'}
                  {fillingStage === 'mapping' && '🔗 Mapping to your vault data...'}
                  {fillingStage === 'filling' && '⚡ Filling form...'}
                </div>
              </div>
            )}

            {validated && (
              <div className={`mb-6 border rounded-lg p-4 ${
                errorCount === 0
                  ? 'bg-green-500/10 border-green-500/50'
                  : 'bg-red-500/10 border-red-500/50'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {errorCount === 0 ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400" />
                  )}
                  <span className={`font-semibold ${errorCount === 0 ? 'text-green-400' : 'text-red-400'}`}>
                    Validation Report
                  </span>
                </div>
                <div className={`text-sm ${errorCount === 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {totalCount} fields checked · {validCount} valid · {errorCount} errors
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {formFields.map((field) => (
                <div
                  key={field.id}
                  className={`${field.type === 'textarea' ? 'md:col-span-2' : ''} ${
                    field.filled ? 'animate-in fade-in duration-400' : ''
                  }`}
                  style={{
                    backgroundColor: field.filled ? 'rgba(187, 247, 208, 0.1)' : undefined,
                    borderRadius: '8px',
                    padding: field.filled ? '12px' : undefined,
                    transition: 'background-color 400ms ease-out',
                  }}
                >
                  <Label className="text-white mb-2 block">
                    {field.label}
                    {field.filled && (
                      <span className="ml-2 text-xs text-green-400 font-normal">✓ Vault</span>
                    )}
                  </Label>
                  {field.type === 'select' ? (
                    <Select value={field.value} onValueChange={(value) => {
                      setFormFields(prev => prev.map(f => f.id === field.id ? { ...f, value } : f));
                    }}>
                      <SelectTrigger className="bg-slate-800 border-slate-700">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : field.type === 'textarea' ? (
                    <Textarea
                      value={field.value}
                      onChange={(e) => {
                        setFormFields(prev => prev.map(f => f.id === field.id ? { ...f, value: e.target.value } : f));
                      }}
                      className="bg-slate-800 border-slate-700 text-white"
                      rows={3}
                    />
                  ) : (
                    <Input
                      type={field.type}
                      value={field.value}
                      onChange={(e) => {
                        setFormFields(prev => prev.map(f => f.id === field.id ? { ...f, value: e.target.value } : f));
                      }}
                      className="bg-slate-800 border-slate-700 text-white"
                    />
                  )}
                  {field.validationError && (
                    <p className="text-red-400 text-xs mt-1">{field.validationError}</p>
                  )}
                </div>
              ))}
            </div>

            {validated && errorCount === 0 && (
              <Button onClick={handleSubmit} className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
                Save →
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
