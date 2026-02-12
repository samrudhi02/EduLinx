import { Button } from '../ui/button';
import { GraduationCap, Users, Award, TrendingUp, Briefcase, ChevronRight, Moon, Sun } from 'lucide-react';
import { Theme } from '../../App';

interface LandingScreenProps {
  onContinue: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function LandingScreen({ onContinue, theme, onThemeChange }: LandingScreenProps) {
  const isDark = theme === 'dark';
  
  const features = [
    {
      icon: GraduationCap,
      title: 'Career Preparation',
      description: 'AI-powered learning paths and skill development'
    },
    {
      icon: Users,
      title: 'Alumni Engagement',
      description: 'Connect with industry professionals for mentorship'
    },
    {
      icon: Award,
      title: 'Placement Readiness',
      description: 'Track progress and prepare for opportunities'
    },
    {
      icon: TrendingUp,
      title: 'Data-Driven Insights',
      description: 'Analytics for institutes to improve outcomes'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col p-6 relative">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => onThemeChange(isDark ? 'light' : 'dark')}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${
            isDark 
              ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
              : 'bg-white/80 backdrop-blur-md border border-gray-200'
          }`}
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-gray-700" />
          )}
        </button>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-40 right-0 w-48 h-48 rounded-full" style={{
        background: isDark 
          ? 'radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent)' 
          : 'radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent)',
        filter: 'blur(70px)'
      }} />

      {/* Logo */}
      <div className="flex flex-col items-center mt-12 mb-8 relative z-10">
        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-xl mb-4 ${
          isDark 
            ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
            : 'bg-white/80 backdrop-blur-md border border-gray-200'
        }`}>
          <GraduationCap className={`w-12 h-12 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
        </div>
        <h1 className={`text-4xl mb-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>EduLinX</h1>
        <p className={`text-sm text-center px-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Bridging the gap between education and career success
        </p>
      </div>

      {/* Purpose Highlights */}
      <div className="flex-1 relative z-10">
        <h2 className={`text-xl mb-6 text-center ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>What We Offer</h2>
        
        <div className="space-y-4 mb-8">
          {features.map((feature, idx) => (
            <div key={idx} className={`rounded-2xl p-4 shadow-lg ${
              isDark 
                ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
                : 'bg-white/80 backdrop-blur-md border border-gray-200'
            }`}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md" style={{
                  background: isDark 
                    ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(99, 102, 241, 0.2))' 
                    : 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(99, 102, 241, 0.1))'
                }}>
                  <feature.icon className={`w-6 h-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`text-sm mb-1 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{feature.title}</h3>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Preview */}
        <div className={`rounded-2xl p-5 shadow-xl mb-6 ${
          isDark 
            ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
            : 'bg-white/80 backdrop-blur-md border border-gray-200'
        }`}>
          <h3 className={`text-sm mb-4 text-center ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Platform Impact</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className={`text-2xl mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>10K+</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Students</p>
            </div>
            <div className="text-center">
              <p className={`text-2xl mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>2K+</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Alumni</p>
            </div>
            <div className="text-center">
              <p className={`text-2xl mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>500+</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Placements</p>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="mt-auto relative z-10">
        <Button
          onClick={onContinue}
          className="w-full h-14 text-white rounded-2xl shadow-2xl text-base"
          style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
          }}
        >
          <span>Get Started</span>
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
        <p className={`text-xs text-center mt-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Empowering students, alumni, and institutions
        </p>
      </div>
    </div>
  );
}