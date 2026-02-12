import { Card, CardContent } from '../ui/card';
import { GraduationCap, Users, Building2, Briefcase, ChevronRight, Moon, Sun } from 'lucide-react';
import { Theme } from '../../App';

interface ModuleSelectionScreenProps {
  onSelectModule: (module: string) => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function ModuleSelectionScreen({ onSelectModule, theme, onThemeChange }: ModuleSelectionScreenProps) {
  const isDark = theme === 'dark';
  
  const modules = [
    {
      id: 'student',
      title: 'Student Module',
      description: 'Career preparation, mentorship, and skill development',
      icon: GraduationCap,
      color: 'from-blue-500 to-indigo-600',
      available: true
    },
    {
      id: 'alumni',
      title: 'Alumni Module',
      description: 'Mentor students and share your career journey',
      icon: Users,
      color: 'from-purple-500 to-pink-600',
      available: true
    },
    {
      id: 'institute',
      title: 'Institute Module',
      description: 'Monitor engagement, analytics, and placement outcomes',
      icon: Building2,
      color: 'from-blue-500 to-blue-600',
      available: true
    },
    {
      id: 'industry',
      title: 'Industry Module',
      description: 'Post opportunities and connect with talent',
      icon: Briefcase,
      color: 'from-green-500 to-emerald-600',
      available: true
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
      <div className="absolute top-20 left-0 w-56 h-56 rounded-full" style={{
        background: isDark 
          ? 'radial-gradient(circle, rgba(99, 102, 241, 0.2), transparent)' 
          : 'radial-gradient(circle, rgba(99, 102, 241, 0.15), transparent)',
        filter: 'blur(80px)'
      }} />
      <div className="absolute bottom-40 right-0 w-48 h-48 rounded-full" style={{
        background: isDark 
          ? 'radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent)' 
          : 'radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent)',
        filter: 'blur(70px)'
      }} />

      {/* Header */}
      <div className="flex flex-col items-center mt-8 mb-8 relative z-10">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-4 ${
          isDark 
            ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
            : 'bg-white/80 backdrop-blur-md border border-gray-200'
        }`}>
          <GraduationCap className={`w-10 h-10 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
        </div>
        <h1 className={`text-3xl mb-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Choose Your Module</h1>
        <p className={`text-sm text-center px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Select the module that matches your role
        </p>
      </div>

      {/* Module Cards */}
      <div className="flex-1 space-y-4 relative z-10">
        {modules.map((module) => (
          <Card
            key={module.id}
            className={`${
              isDark 
                ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]' 
                : 'bg-white/80 backdrop-blur-md border-gray-200'
            } border shadow-xl rounded-2xl overflow-hidden transition-all ${
              module.available 
                ? 'cursor-pointer hover:shadow-2xl active:scale-95' 
                : 'opacity-60'
            }`}
            onClick={() => module.available && onSelectModule(module.id)}
          >
            <CardContent className="p-0">
              {/* Header with gradient */}
              <div className={`bg-gradient-to-r ${module.color} p-5 relative`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <module.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-1">{module.title}</h3>
                      <p className="text-white/90 text-xs">
                        {module.available ? 'Available' : 'Coming Soon'}
                      </p>
                    </div>
                  </div>
                  {module.available && (
                    <ChevronRight className="w-6 h-6 text-white" />
                  )}
                </div>
              </div>

              {/* Description */}
              <div className={`p-5 ${
                isDark 
                  ? 'bg-[rgba(30,30,50,0.5)] backdrop-blur-sm' 
                  : 'bg-white/50 backdrop-blur-sm'
              }`}>
                <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{module.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer Note */}
      <div className={`mt-6 rounded-2xl p-4 text-center relative z-10 ${
        isDark 
          ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
          : 'bg-white/80 backdrop-blur-md border border-gray-200'
      }`}>
        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Each module is designed for a specific role with tailored features and insights
        </p>
      </div>
    </div>
  );
}