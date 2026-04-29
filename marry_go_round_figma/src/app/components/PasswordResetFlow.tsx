import { useState } from 'react';
import { Step1Email } from './password-reset/Step1Email';
import { Step2Confirmation } from './password-reset/Step2Confirmation';
import { Step3NewPassword } from './password-reset/Step3NewPassword';
import { Step4Success } from './password-reset/Step4Success';
import { PaperCard, TapeStrip, BulletinPin } from './PaperTextures';

interface PasswordResetFlowProps {
  onClose: () => void;
  onLogin: () => void;
}

export function PasswordResetFlow({ onClose, onLogin }: PasswordResetFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (submittedEmail: string) => {
    setEmail(submittedEmail);
    setCurrentStep(2);
  };

  const handlePasswordReset = () => {
    setCurrentStep(4);
  };

  const handleLoginClick = () => {
    onClose();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3CfeColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.75 0 0 0 0 0.6 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundColor: '#C4A57B',
    }}>
      <div className="w-full max-w-md relative">
        <PaperCard rotation={-0.5} shadow="heavy" texture="white" className="rounded-3xl border-4 border-white/50 p-8 md:p-12">
          <TapeStrip type="washi" rotation={-4} className="-top-4 left-1/4 w-40 h-10" />
          <TapeStrip type="frosted" rotation={3} className="-top-4 right-1/4 w-32 h-10" />

          <BulletinPin className="top-6 left-8" color="#FF69B4" />
          <BulletinPin className="top-6 right-8" color="#6EC1E4" />

          {/* Decorative sticker */}
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-3xl transform rotate-12">
            🔑
          </div>

          {currentStep === 1 && (
            <Step1Email onSubmit={handleEmailSubmit} onCancel={onClose} />
          )}

          {currentStep === 2 && (
            <Step2Confirmation
              email={email}
              onNext={() => setCurrentStep(3)}
              onBack={() => setCurrentStep(1)}
            />
          )}

          {currentStep === 3 && (
            <Step3NewPassword
              onSubmit={handlePasswordReset}
              onBack={() => setCurrentStep(2)}
            />
          )}

          {currentStep === 4 && (
            <Step4Success onLogin={handleLoginClick} />
          )}
        </PaperCard>

        {/* Decorative elements */}
        <div className="absolute -bottom-8 -left-8 text-4xl opacity-20 pointer-events-none transform rotate-12">💌</div>
        <div className="absolute -top-8 -right-8 text-3xl opacity-15 pointer-events-none transform -rotate-12">⭐</div>
      </div>
    </div>
  );
}
