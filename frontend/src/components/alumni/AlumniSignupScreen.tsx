import { useState } from 'react';
import { AlumniScreen, Theme } from '../../App';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Users, Mail, Lock, User, Phone, Building2, Briefcase } from 'lucide-react';
import { getThemeClasses } from '../utils/themeUtils';

interface AlumniSignupScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
  onSignup: (payload: {
    fullName: string;
    email: string;
    phone: string;
    company: string;
    roleTitle: string;
    password: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  theme: Theme;
}

export function AlumniSignupScreen({ navigateTo, onSignup, theme }: AlumniSignupScreenProps) {
  const tc = getThemeClasses(theme);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  return (
    <div className="min-h-screen flex flex-col p-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full" style={{
        background: theme === 'dark' 
          ? 'radial-gradient(circle, rgba(156, 39, 176, 0.2), transparent)'
          : 'radial-gradient(circle, rgba(156, 39, 176, 0.15), transparent)',
        filter: 'blur(60px)'
      }} />

      {/* Logo & Branding */}
      <div className="flex flex-col items-center mt-8 mb-6 relative z-10">
        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl mb-3 ${tc.card}`}>
          <Users className="w-10 h-10" style={{ color: tc.accentPurple }} />
        </div>
        <h1 className={`text-3xl mb-1 ${tc.text}`}>Join as Mentor</h1>
        <p className={`text-sm ${tc.textMuted}`}>Share your expertise with students</p>
      </div>

      {/* Signup Form Card */}
      <div className={`${tc.card} rounded-3xl p-6 shadow-2xl flex-1 flex flex-col relative z-10 border overflow-y-auto`}>
        {/* Role Badge */}
        <div className={`mb-5 flex items-center gap-2 ${tc.badge.purple} rounded-xl p-3 border`}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
            background: theme === 'dark' ? 'rgba(156, 39, 176, 0.2)' : 'rgba(156, 39, 176, 0.15)'
          }}>
            <Users className="w-5 h-5" style={{ color: tc.accentPurple }} />
          </div>
          <div>
            <p className={`text-xs ${tc.textMuted}`}>Signing up as</p>
            <p className="text-sm" style={{ color: tc.accentPurple }}>Alumni Mentor</p>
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
                placeholder="Dr. Sarah Chen"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Email Address</label>
            <div className="relative">
              <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="email"
                placeholder="alumni@email.com"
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
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Current Company</label>
            <div className="relative">
              <Building2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="text"
                placeholder="Google"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={`text-sm mb-1.5 block ${tc.text}`}>Job Title</label>
            <div className="relative">
              <Briefcase className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
              <Input 
                type="text"
                placeholder="Senior ML Engineer"
                className={`${tc.input} h-12 rounded-xl pl-11`}
                value={roleTitle}
                onChange={(event) => setRoleTitle(event.target.value)}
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
            if (!fullName || !email || !phone || !company || !roleTitle || !password || !confirmPassword) {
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
              company,
              roleTitle,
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
          style={{ background: tc.gradient.purple }}
        >
          {isSubmitting ? 'Creating Account...' : 'Create Mentor Account'}
        </Button>

        <div className="text-center text-sm">
          <span className={tc.textMuted}>Already a mentor? </span>
          <button className="text-sm" style={{ color: tc.accentPurple }} onClick={() => navigateTo('login')}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
