import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { GraduationCap, Mail, Lock, User, Phone, Building2 } from 'lucide-react';
import { StudentScreen, Theme } from '../../App';

interface StudentSignupScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  onSignup: (payload: {
    fullName: string;
    email: string;
    phone: string;
    institute: string;
    password: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  theme: Theme;
}

export function StudentSignupScreen({ navigateTo, onSignup, theme }: StudentSignupScreenProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          input: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-gray-100',
          badge: 'bg-[rgba(33,150,243,0.2)] text-blue-300 border-[rgba(33,150,243,0.3)]',
          button: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
          iconColor: '#2196f3'
        };
      default: // light
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          input: 'bg-gray-50 border-gray-200 text-gray-900',
          badge: 'bg-blue-50 text-blue-700 border-blue-200',
          button: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
          iconColor: '#2196f3'
        };
    }
  };

  const tc = getThemeClasses();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institute, setInstitute] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  return (
    <div className="min-h-screen flex flex-col p-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full" style={{
        background: theme === 'dark' 
          ? 'radial-gradient(circle, rgba(33, 150, 243, 0.2), transparent)'
          : 'radial-gradient(circle, rgba(33, 150, 243, 0.15), transparent)',
        filter: 'blur(60px)'
      }} />

      {/* Logo & Branding */}
      <div className="flex flex-col items-center mt-8 mb-6 relative z-10">
        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl mb-3 ${tc.card}`}>
          <GraduationCap className="w-10 h-10" style={{ color: tc.iconColor }} />
        </div>
        <h1 className={`text-3xl mb-1 ${tc.text}`}>Create Account</h1>
        <p className={`text-sm ${tc.textMuted}`}>Join EduLinX as a Student</p>
      </div>

      {/* Signup Form Card */}
      <div className={`${tc.card} rounded-3xl p-6 shadow-2xl flex-1 flex flex-col relative z-10 border overflow-y-auto`}>
        {/* Role Badge */}
        <div className={`mb-5 flex items-center gap-2 ${tc.badge} rounded-xl p-3 border`}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
            background: theme === 'dark' ? 'rgba(33, 150, 243, 0.2)' : 'rgba(33, 150, 243, 0.15)'
          }}>
            <GraduationCap className="w-5 h-5" style={{ color: tc.iconColor }} />
          </div>
          <div>
            <p className={`text-xs ${tc.textMuted}`}>Signing up as</p>
            <p className="text-sm" style={{ color: tc.iconColor }}>Student</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 mb-6">
          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Full Name</label>
            <div className="relative">
              <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="text"
                placeholder="John Doe"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Student Email</label>
            <div className="relative">
              <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="email"
                placeholder="student@college.edu"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Phone Number</label>
            <div className="relative">
              <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="tel"
                placeholder="+1 (555) 000-0000"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>College/University</label>
            <div className="relative">
              <Building2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="text"
                placeholder="MIT"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={institute}
                onChange={(event) => setInstitute(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Password</label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="password"
                placeholder="••••••••"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Confirm Password</label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="password"
                placeholder="••••••••"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </div>
          </div>
        </div>

        {formMessage ? (
          <div className={`text-xs mb-4 ${tc.textMuted}`}>{formMessage}</div>
        ) : null}

        {/* Action Button */}
        <Button 
          onClick={async () => {
            if (isSubmitting) {
              return;
            }
            if (!fullName || !email || !phone || !institute || !password || !confirmPassword) {
              setFormMessage('Please complete all fields.');
              return;
            }
            if (password !== confirmPassword) {
              setFormMessage('Passwords do not match.');
              return;
            }
            setIsSubmitting(true);
            setFormMessage('');
            const result = await onSignup({
              fullName,
              email,
              phone,
              institute,
              password
            });
            setIsSubmitting(false);
            if (!result.ok) {
              setFormMessage(result.message ?? 'Signup failed.');
              return;
            }
            navigateTo('dashboard');
          }}
          className="w-full h-12 text-white rounded-xl mb-4 shadow-lg"
          style={{ background: tc.button }}
        >
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
        </Button>

        <div className="text-center text-sm">
          <span className={tc.textMuted}>Already have an account? </span>
          <button className="text-sm" style={{ color: tc.iconColor }} onClick={() => navigateTo('login')}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
