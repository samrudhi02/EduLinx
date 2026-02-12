import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { GraduationCap, Mail, Lock, Palette } from 'lucide-react';
import { Theme } from '../../App';

interface StudentLoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onCreateAccount: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function StudentLoginScreen({ onLogin, onCreateAccount, theme, onThemeChange }: StudentLoginScreenProps) {
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const themes: { id: Theme; name: string; preview: string }[] = [
    { id: 'dark', name: 'Professional Dark', preview: 'linear-gradient(135deg, #1a1a2e, #16213e)' },
    { id: 'light', name: 'Clean Light', preview: 'linear-gradient(135deg, #f8f9fa, #e9ecef)' }
  ];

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

  return (
    <div className="min-h-screen flex flex-col p-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full" style={{
        background: theme === 'dark' 
          ? 'radial-gradient(circle, rgba(33, 150, 243, 0.2), transparent)'
          : theme === 'light'
          ? 'radial-gradient(circle, rgba(33, 150, 243, 0.15), transparent)'
          : 'radial-gradient(circle, rgba(33, 150, 243, 0.3), transparent)',
        filter: 'blur(60px)'
      }} />

      {/* Logo & Branding */}
      <div className="flex flex-col items-center mt-12 mb-8 relative z-10">
        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-xl mb-4 ${tc.card}`}>
          <GraduationCap className="w-12 h-12" style={{ color: tc.iconColor }} />
        </div>
        <h1 className={`text-4xl mb-2 ${tc.text}`}>EduLinX</h1>
        <p className={`text-sm ${tc.textMuted}`}>Student Portal</p>
      </div>

      {/* Login Form Card */}
      <div className={`${tc.card} rounded-3xl p-6 shadow-2xl flex-1 flex flex-col relative z-10 border`}>
        <div className="mb-6">
          <h2 className={`text-2xl mb-2 ${tc.text}`}>Student Login</h2>
          <p className={`text-sm ${tc.textMuted}`}>
            Access your career journey and mentorship
          </p>
        </div>

        {/* Role Badge */}
        <div className={`mb-6 flex items-center gap-2 ${tc.badge} rounded-xl p-3 border`}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
            background: theme === 'dark' 
              ? 'rgba(33, 150, 243, 0.2)'
              : theme === 'light'
              ? 'rgba(33, 150, 243, 0.15)'
              : 'rgba(33, 150, 243, 0.2)'
          }}>
            <GraduationCap className="w-5 h-5" style={{ color: tc.iconColor }} />
          </div>
          <div>
            <p className={`text-xs ${tc.textMuted}`}>Signing in as</p>
            <p className="text-sm" style={{ color: tc.iconColor }}>Student</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 mb-6">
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

          <div className="text-right">
            <button className="text-sm" style={{ color: tc.iconColor }}>
              Forgot password?
            </button>
          </div>
        </div>

        {/* Action Button */}
        <Button 
          onClick={() => onLogin(email, password)}
          className="w-full h-12 text-white rounded-xl mb-4 shadow-lg"
          style={{ background: tc.button }}
        >
          Sign In
        </Button>

        <div className="text-center text-sm mb-4">
          <span className={tc.textMuted}>New to EduLinX? </span>
          <button className="text-sm" style={{ color: tc.iconColor }} onClick={onCreateAccount}>
            Create Account
          </button>
        </div>

        {/* Theme Selector */}
        <div className="mt-auto pt-6 border-t" style={{
          borderColor: theme === 'dark' 
            ? 'rgba(255, 255, 255, 0.1)'
            : theme === 'light'
            ? 'rgba(0, 0, 0, 0.1)'
            : 'rgba(166, 124, 82, 0.2)'
        }}>
          <button 
            onClick={() => setShowThemeSelector(!showThemeSelector)}
            className={`flex items-center gap-2 text-sm ${tc.textMuted} mb-3`}
          >
            <Palette className="w-4 h-4" />
            <span>Theme: {themes.find(t => t.id === theme)?.name}</span>
          </button>

          {showThemeSelector && (
            <div className="grid grid-cols-2 gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onThemeChange(t.id);
                    setShowThemeSelector(false);
                  }}
                  className={`p-2 rounded-lg border-2 transition-all ${
                    theme === t.id 
                      ? 'border-current' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  style={theme === t.id ? { borderColor: tc.iconColor } : {}}
                >
                  <div 
                    className="w-full h-12 rounded-lg mb-1"
                    style={{ background: t.preview }}
                  />
                  <p className={`text-xs ${tc.textMuted}`}>{t.name}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
