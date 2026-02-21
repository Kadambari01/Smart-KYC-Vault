import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, Zap, Settings, FileText, Lock, CheckCircle2, Clock } from 'lucide-react';

export function Landing() {
  const navigate = useNavigate();

  const scrollToComparison = () => {
    document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-6 h-6 text-blue-500" />
            <span className="text-xl font-bold">KYC Vault</span>
          </div>
          <Button onClick={() => navigate('/login')} variant="outline">
            Login
          </Button>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Submit your KYC once.
          <br />
          <span className="text-blue-500">Use it everywhere.</span>
        </h1>
        <p className="text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
          Stop refilling the same forms. KYC Vault stores your verified identity and fills any application
          instantly — with your consent.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => navigate('/login')}
            className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6"
          >
            Get Started →
          </Button>
          <Button size="lg" variant="outline" onClick={scrollToComparison} className="text-lg px-8 py-6">
            See How It Works
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-slate-900 rounded-lg p-8 text-center border border-slate-800">
            <div className="text-4xl font-bold text-blue-500 mb-2">10x</div>
            <div className="text-slate-300">Faster</div>
          </div>
          <div className="bg-slate-900 rounded-lg p-8 text-center border border-slate-800">
            <div className="text-4xl font-bold text-blue-500 mb-2">Zero</div>
            <div className="text-slate-300">Repeated Submissions</div>
          </div>
          <div className="bg-slate-900 rounded-lg p-8 text-center border border-slate-800">
            <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
            <div className="text-slate-300">Consent Controlled</div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="bg-slate-900 rounded-lg p-8 border border-slate-800">
            <Lock className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Secure Vault</h3>
            <p className="text-slate-400 leading-relaxed">
              Military-grade AES-256 encryption keeps your data safe. Zero-knowledge architecture means only you
              can access your information.
            </p>
          </div>
          <div className="bg-slate-900 rounded-lg p-8 border border-slate-800">
            <Zap className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Auto Form Fill</h3>
            <p className="text-slate-400 leading-relaxed">
              One click fills any form instantly. No more typing the same information repeatedly. Save hours on
              every application.
            </p>
          </div>
          <div className="bg-slate-900 rounded-lg p-8 border border-slate-800">
            <Settings className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Consent Control</h3>
            <p className="text-slate-400 leading-relaxed">
              You decide who sees what. Grant, modify, or revoke access to any institution at any time. Full
              transparency and control.
            </p>
          </div>
          <div className="bg-slate-900 rounded-lg p-8 border border-slate-800">
            <FileText className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Audit Trail</h3>
            <p className="text-slate-400 leading-relaxed">
              Complete visibility into who accessed your data, when, and why. Download detailed audit reports
              anytime.
            </p>
          </div>
        </div>
      </section>

      <section id="comparison" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">The Difference Is Clear</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-slate-900 rounded-lg p-8 border border-slate-800">
            <h3 className="text-2xl font-bold mb-6 text-slate-400">Traditional KYC</h3>
            <div className="space-y-4">
              {[
                'Download form',
                'Fill manually',
                'Collect documents',
                'Submit application',
                'Rejected - missing info',
                'Redo entire process',
                'Finally approved',
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-400">{step}</span>
                </div>
              ))}
              <div className="pt-4 border-t border-slate-800">
                <span className="text-red-400 font-semibold">Time: 3-5 days</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/20 to-slate-900 rounded-lg p-8 border-2 border-blue-500">
            <h3 className="text-2xl font-bold mb-6 text-blue-400">With KYC Vault</h3>
            <div className="space-y-4">
              {[
                'Open form',
                'Click Auto-Fill',
                'Review prefilled data',
                'Submit',
                'Done ✓',
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">{step}</span>
                </div>
              ))}
              <div className="pt-4 border-t border-slate-700">
                <span className="text-green-400 font-semibold text-lg">Time: 2 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-slate-500 text-sm">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              AES-256 Encrypted
            </span>
            <span>·</span>
            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Zero Knowledge Architecture
            </span>
            <span>·</span>
            <span>© 2024 KYC Vault</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
