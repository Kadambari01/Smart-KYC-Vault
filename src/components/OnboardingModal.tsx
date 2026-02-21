import { useState } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OnboardingModalProps {
  onComplete: () => void;
}

const steps = [
  {
    title: 'Welcome to KYC Vault',
    subtitle: 'Your identity, secured',
    description: 'Store all your verified KYC documents in one secure vault and never fill the same form twice.',
  },
  {
    title: 'Your Vault',
    subtitle: 'All your KYC data in one place',
    description: 'Your personal information, identity documents, and financial details - securely encrypted and ready to use.',
  },
  {
    title: 'Auto-Fill Magic',
    subtitle: 'Fill any form in seconds',
    description: 'Click one button and watch as your verified data instantly fills any application form - fast, accurate, and effortless.',
  },
  {
    title: 'Consent Control',
    subtitle: 'You decide what to share',
    description: 'Control exactly what information each institution can access. Grant, modify, or revoke permissions anytime.',
  },
];

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = steps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-lg shadow-2xl max-w-lg w-full p-8 relative animate-in zoom-in-95 duration-300">
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-8">
          <div className="flex gap-2 mb-6">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  index <= currentStep ? 'bg-blue-500' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-white">{step.title}</h2>
            <p className="text-xl text-blue-400">{step.subtitle}</p>
            <p className="text-slate-300 text-base leading-relaxed mt-4">{step.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          <button
            onClick={handleSkip}
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            Skip
          </button>

          <Button onClick={handleNext} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
            {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
