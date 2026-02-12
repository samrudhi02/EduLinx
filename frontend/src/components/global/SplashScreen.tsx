import { GraduationCap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Theme } from '../../App';

interface SplashScreenProps {
  theme: Theme;
}

export function SplashScreen({ theme }: SplashScreenProps) {
  const isDark = theme === 'dark';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full" style={{
        background: isDark 
          ? 'radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent)' 
          : 'radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent)',
        filter: 'blur(60px)'
      }} />
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full" style={{
        background: isDark 
          ? 'radial-gradient(circle, rgba(147, 51, 234, 0.3), transparent)' 
          : 'radial-gradient(circle, rgba(147, 51, 234, 0.2), transparent)',
        filter: 'blur(70px)'
      }} />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className={`w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl mb-6 ${
          isDark 
            ? 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)]' 
            : 'bg-white/80 backdrop-blur-md border border-gray-200'
        }`}>
          <GraduationCap className={`w-14 h-14 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
        </div>
      </motion.div>

      {/* App Name */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`text-5xl mb-3 relative z-10 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}
      >
        EduLinX
      </motion.h1>

      {/* Tagline */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className={`flex items-center gap-2 relative z-10 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
      >
        <Sparkles className="w-4 h-4" />
        <p className="text-sm">Empowering Career Success</p>
      </motion.div>

      {/* Loading Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-12 relative z-10"
      >
        <div className="flex gap-2">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
            className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
            className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
            className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}
          />
        </div>
      </motion.div>
    </div>
  );
}