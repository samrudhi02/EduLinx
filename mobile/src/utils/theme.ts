// Theme definition decoupled from App.tsx to avoid circular dependencies
export type Theme = 'dark' | 'light';

export const getStudentTheme = (theme: Theme) => {
  const isDark = theme === 'dark';
  return {
    cardBg: isDark ? 'rgba(30,30,50,0.7)' : 'rgba(255,255,255,0.85)',
    cardBorder: isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
    text: isDark ? '#f3f4f6' : '#111827',
    textMuted: isDark ? '#9ca3af' : '#6b7280',
    inputBg: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6',
    inputBorder: isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
    accent: '#2196f3',
    badge: {
      blue: isDark ? 'rgba(33,150,243,0.2)' : 'rgba(33,150,243,0.08)',
      blueText: isDark ? '#93c5fd' : '#1d4ed8',
      green: isDark ? 'rgba(76,175,80,0.1)' : 'rgba(76,175,80,0.08)',
      greenText: isDark ? '#86efac' : '#166534',
      orange: isDark ? 'rgba(255,152,0,0.1)' : 'rgba(255,152,0,0.08)',
      orangeText: isDark ? '#fdba74' : '#c2410c',
      purple: isDark ? 'rgba(156,39,176,0.2)' : 'rgba(156,39,176,0.08)',
      purpleText: isDark ? '#e9d5ff' : '#6b21a8',
      amber: isDark ? 'rgba(255,193,7,0.1)' : 'rgba(255,193,7,0.08)',
      amberText: isDark ? '#fde68a' : '#b45309'
    },
    gradientBlue: ['#2196f3', '#1976d2'] as const,
    gradientGreen: ['#4caf50', '#45a049'] as const,
    gradientOrange: ['#ff9800', '#f57c00'] as const,
    gradientPurple: ['#9c27b0', '#7b1fa2'] as const,
    neutralBg: isDark ? 'rgba(255,255,255,0.03)' : '#f9fafb'
  };
};
