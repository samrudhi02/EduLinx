import { Theme } from '../../App';

export const getThemeClasses = (theme: Theme) => {
  switch (theme) {
    case 'dark':
      return {
        card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
        text: 'text-gray-100',
        textMuted: 'text-gray-400',
        input: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-gray-100',
        badge: {
          blue: 'bg-[rgba(33,150,243,0.2)] text-blue-300 border-[rgba(33,150,243,0.3)]',
          purple: 'bg-[rgba(156,39,176,0.2)] text-purple-300 border-[rgba(156,39,176,0.3)]',
          green: 'bg-[rgba(76,175,80,0.1)] text-green-300 border-[rgba(76,175,80,0.3)]',
          orange: 'bg-[rgba(255,152,0,0.1)] text-orange-300 border-[rgba(255,152,0,0.3)]',
          amber: 'bg-[rgba(255,193,7,0.1)] text-amber-300 border-[rgba(255,193,7,0.2)]'
        },
        background: {
          light: 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]',
          medium: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.15)]'
        },
        accent: '#2196f3',
        accentPurple: '#9c27b0',
        gradient: {
          blue: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
          purple: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)',
          green: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)',
          orange: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
        }
      };
    default: // light
      return {
        card: 'bg-white/80 backdrop-blur-md border-gray-200',
        text: 'text-gray-900',
        textMuted: 'text-gray-600',
        input: 'bg-gray-50 border-gray-200 text-gray-900',
        badge: {
          blue: 'bg-blue-50 text-blue-700 border-blue-200',
          purple: 'bg-purple-50 text-purple-700 border-purple-200',
          green: 'bg-green-50 text-green-700 border-green-200',
          orange: 'bg-orange-50 text-orange-700 border-orange-200',
          amber: 'bg-amber-50 text-amber-700 border-amber-200'
        },
        background: {
          light: 'bg-gray-50 border-gray-200',
          medium: 'bg-gray-100 border-gray-300'
        },
        accent: '#2196f3',
        accentPurple: '#9c27b0',
        gradient: {
          blue: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
          purple: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)',
          green: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)',
          orange: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
        }
      };
  }
};
