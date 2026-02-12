import { IndustryScreen, Theme } from '../../App';
import { Home, Briefcase, Users, Brain, Settings } from 'lucide-react';

interface BottomNavProps {
  currentScreen: IndustryScreen;
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function BottomNav({ currentScreen, navigateTo, theme }: BottomNavProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.9)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          textMuted: 'text-gray-400',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
      case 'light':
        return {
          card: 'bg-white/90 backdrop-blur-md border-gray-200',
          textMuted: 'text-gray-600',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
      default:
        return {
          card: 'glass-card',
          textMuted: 'text-[#8b7d6b]',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const navItems = [
    { id: 'dashboard' as IndustryScreen, icon: Home, label: 'Home' },
    { id: 'opportunities' as IndustryScreen, icon: Briefcase, label: 'Opportunities' },
    { id: 'applicants' as IndustryScreen, icon: Users, label: 'Candidates' },
    { id: 'ai-intelligence' as IndustryScreen, icon: Brain, label: 'Insights' },
    { id: 'settings' as IndustryScreen, icon: Settings, label: 'Settings' }
  ];

  return (
    <div className={`fixed bottom-0 left-0 right-0 ${tc.card} border-t shadow-2xl z-20`} style={{
      borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.2)'
    }}>
      <div className="max-w-md mx-auto flex justify-around py-3 px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => navigateTo(item.id)}
            className="flex flex-col items-center gap-1 min-w-0"
          >
            {currentScreen === item.id ? (
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{
                background: tc.gradient
              }}>
                <item.icon className="w-5 h-5 text-white" />
              </div>
            ) : (
              <div className={`w-10 h-10 ${tc.card} border rounded-xl flex items-center justify-center shadow-sm`}>
                <item.icon className="w-5 h-5" style={{ color: tc.accent }} />
              </div>
            )}
            <span className={`text-xs truncate ${currentScreen === item.id ? '' : tc.textMuted}`} style={
              currentScreen === item.id ? { color: tc.accent } : {}
            }>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}