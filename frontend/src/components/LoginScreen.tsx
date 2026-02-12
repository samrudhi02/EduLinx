import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { GraduationCap, Mail, Lock, Sparkles } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-6">
      {/* Logo & Branding */}
      <div className="flex flex-col items-center mt-12 mb-8">
        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl mb-4">
          <GraduationCap className="w-12 h-12 text-purple-600" />
        </div>
        <h1 className="text-white text-4xl mb-2">EduLinX</h1>
        <div className="flex items-center gap-2 text-purple-100">
          <Sparkles className="w-4 h-4" />
          <p className="text-sm">AI-Powered Career Platform</p>
        </div>
      </div>

      {/* Login/Signup Form Card */}
      <div className="bg-white rounded-3xl p-6 shadow-2xl flex-1 flex flex-col">
        <div className="mb-6">
          <h2 className="text-gray-800 text-2xl mb-2">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-gray-500 text-sm">
            {isSignup 
              ? 'Start your career journey with AI mentorship' 
              : 'Sign in to continue your learning path'}
          </p>
        </div>

        {/* Role Badge */}
        <div className="mb-6 flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-xl p-3">
          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Signing in as</p>
            <p className="text-sm text-purple-700">Student</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 mb-6">
          {isSignup && (
            <div>
              <label className="text-sm text-gray-600 mb-1.5 block">Full Name</label>
              <Input 
                placeholder="Enter your name"
                className="bg-gray-50 border-gray-200 h-12 rounded-xl"
              />
            </div>
          )}
          
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="email"
                placeholder="student@university.edu"
                className="bg-gray-50 border-gray-200 h-12 rounded-xl pl-11"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="password"
                placeholder="••••••••"
                className="bg-gray-50 border-gray-200 h-12 rounded-xl pl-11"
              />
            </div>
          </div>

          {!isSignup && (
            <div className="text-right">
              <button className="text-sm text-purple-600">
                Forgot password?
              </button>
            </div>
          )}
        </div>

        {/* Action Button */}
        <Button 
          onClick={onLogin}
          className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl mb-4"
        >
          {isSignup ? 'Create Account' : 'Sign In'}
        </Button>

        {/* Toggle Login/Signup */}
        <div className="text-center text-sm text-gray-600">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button 
            onClick={() => setIsSignup(!isSignup)}
            className="text-purple-600"
          >
            {isSignup ? 'Sign In' : 'Sign Up'}
          </button>
        </div>

        {/* Features Preview */}
        <div className="mt-auto pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400 mb-3 text-center">Platform Features</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center p-2 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
              <p className="text-xs text-gray-700">AI Mentorship</p>
            </div>
            <div className="text-center p-2 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
              <p className="text-xs text-gray-700">Career Paths</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
