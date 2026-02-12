import { InstituteScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { 
  ArrowLeft, Settings, Moon, Sun, Bell, 
  HelpCircle, Shield, LogOut, AlertCircle, User
} from 'lucide-react';
import { useState } from 'react';

interface InstituteSettingsScreenProps {
  navigateTo: (screen: InstituteScreen) => void;
  theme: Theme;
  onLogout?: () => void;
  onThemeChange?: (theme: Theme) => void;
}

export function InstituteSettingsScreen({ navigateTo, theme, onLogout, onThemeChange }: InstituteSettingsScreenProps) {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#60a5fa',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      default: // light
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#3b82f6',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`w-10 h-10 ${tc.card} border rounded-full flex items-center justify-center shadow-md`}
          >
            <ArrowLeft className="w-5 h-5" style={{ color: tc.accent }} />
          </button>
          <div>
            <h1 className={`text-2xl ${tc.text}`}>Settings</h1>
            <p className={`text-sm ${tc.textMuted}`}>Manage your preferences</p>
          </div>
        </div>

        {/* Account Information */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Account Information</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className={`text-xs ${tc.textMuted} mb-1`}>Institution Name</p>
                <p className={`text-sm ${tc.text}`}>MIT College of Engineering</p>
              </div>
              <div>
                <p className={`text-xs ${tc.textMuted} mb-1`}>Admin Email</p>
                <p className={`text-sm ${tc.text}`}>admin@mitcoe.edu</p>
              </div>
              <div>
                <p className={`text-xs ${tc.textMuted} mb-1`}>License Type</p>
                <p className={`text-sm ${tc.text}`}>Enterprise Plan</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Appearance</h3>
            </div>
            
            {/* Theme Toggle */}
            <div className={`p-4 rounded-xl border ${ 
              theme === 'dark'
                ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? (
                    <Moon className="w-5 h-5" style={{ color: tc.accent }} />
                  ) : (
                    <Sun className="w-5 h-5" style={{ color: tc.accent }} />
                  )}
                  <div>
                    <p className={`text-sm ${tc.text}`}>Theme</p>
                    <p className={`text-xs ${tc.textMuted}`}>
                      {theme === 'dark' ? 'Professional Dark' : 'Clean Light'}
                    </p>
                  </div>
                </div>
                {onThemeChange && (
                  <Switch 
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => onThemeChange(checked ? 'dark' : 'light')}
                  />
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Notifications</h3>
            </div>
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border ${ 
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${tc.text}`}>Email Notifications</p>
                    <p className={`text-xs ${tc.textMuted}`}>Receive updates via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <div className={`p-4 rounded-xl border ${ 
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${tc.text}`}>Push Notifications</p>
                    <p className={`text-xs ${tc.textMuted}`}>Get real-time alerts</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help & Support */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Help & Support</h3>
            </div>
            <div className="space-y-3">
              <button className={`w-full p-3 rounded-xl text-left transition-colors ${ 
                theme === 'dark'
                  ? 'hover:bg-[rgba(255,255,255,0.05)]'
                  : 'hover:bg-gray-100'
              }`}>
                <p className={`text-sm ${tc.text}`}>FAQs</p>
                <p className={`text-xs ${tc.textMuted}`}>Frequently asked questions</p>
              </button>
              <button className={`w-full p-3 rounded-xl text-left transition-colors ${ 
                theme === 'dark'
                  ? 'hover:bg-[rgba(255,255,255,0.05)]'
                  : 'hover:bg-gray-100'
              }`}>
                <p className={`text-sm ${tc.text}`}>Contact Support</p>
                <p className={`text-xs ${tc.textMuted}`}>Get help from our team</p>
              </button>
              <button className={`w-full p-3 rounded-xl text-left transition-colors ${ 
                theme === 'dark'
                  ? 'hover:bg-[rgba(255,255,255,0.05)]'
                  : 'hover:bg-gray-100'
              }`}>
                <p className={`text-sm ${tc.text}`}>Privacy Policy</p>
                <p className={`text-xs ${tc.textMuted}`}>Learn about data protection</p>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Security</h3>
            </div>
            <div className="space-y-3">
              <button className={`w-full p-3 rounded-xl text-left transition-colors ${ 
                theme === 'dark'
                  ? 'hover:bg-[rgba(255,255,255,0.05)]'
                  : 'hover:bg-gray-100'
              }`}>
                <p className={`text-sm ${tc.text}`}>Change Password</p>
                <p className={`text-xs ${tc.textMuted}`}>Update your password</p>
              </button>
              <button className={`w-full p-3 rounded-xl text-left transition-colors ${ 
                theme === 'dark'
                  ? 'hover:bg-[rgba(255,255,255,0.05)]'
                  : 'hover:bg-gray-100'
              }`}>
                <p className={`text-sm ${tc.text}`}>Two-Factor Authentication</p>
                <p className={`text-xs ${tc.textMuted}`}>Add extra security</p>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Divider */}
        <div className={`my-6 border-t ${ 
          theme === 'dark'
            ? 'border-[rgba(255,255,255,0.1)]'
            : 'border-gray-200'
        }`}></div>

        {/* Logout Button - Final Item */}
        {onLogout && (
          <Card className={`${
            theme === 'dark' 
              ? 'bg-[rgba(220,38,38,0.1)] backdrop-blur-md border-red-500/30' 
              : 'bg-red-50/50 backdrop-blur-md border-red-200/50'
          } border shadow-lg rounded-2xl overflow-hidden mb-6`}>
            <CardContent className="p-0">
              <button
                onClick={() => setShowLogoutDialog(true)}
                className={`w-full p-5 flex items-center justify-between transition-all ${ 
                  theme === 'dark'
                    ? 'hover:bg-[rgba(220,38,38,0.15)]'
                    : 'hover:bg-red-100/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <LogOut className={`w-5 h-5 ${
                    theme === 'dark' ? 'text-red-400' : 'text-red-600'
                  }`} />
                  <div className="text-left">
                    <p className={`text-sm ${
                      theme === 'dark' ? 'text-red-400' : 'text-red-600'
                    }`}>Logout</p>
                    <p className={`text-xs ${
                      theme === 'dark' ? 'text-red-400/70' : 'text-red-600/70'
                    }`}>Sign out of your account</p>
                  </div>
                </div>
                <AlertCircle className={`w-5 h-5 ${
                  theme === 'dark' ? 'text-red-400' : 'text-red-600'
                }`} />
              </button>
            </CardContent>
          </Card>
        )}

        {/* Logout Confirmation Dialog */}
        {showLogoutDialog && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className={`${tc.card} border-0 shadow-2xl rounded-2xl overflow-hidden max-w-sm w-full`}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    theme === 'dark' 
                      ? 'bg-red-500/20' 
                      : 'bg-red-100'
                  }`}>
                    <LogOut className={`w-6 h-6 ${
                      theme === 'dark' ? 'text-red-400' : 'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <h3 className={`text-lg ${tc.text}`}>Confirm Logout</h3>
                    <p className={`text-sm ${tc.textMuted}`}>Are you sure?</p>
                  </div>
                </div>
                <p className={`text-sm ${tc.textMuted} mb-6`}>
                  You will be returned to the module selection screen.
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className={`flex-1 h-11 rounded-lg ${
                      theme === 'dark'
                        ? 'border-[rgba(255,255,255,0.2)] text-gray-300 hover:bg-[rgba(255,255,255,0.05)]'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setShowLogoutDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className={`flex-1 h-11 rounded-lg text-white shadow-md ${
                      theme === 'dark'
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                    onClick={() => {
                      setShowLogoutDialog(false);
                      onLogout?.();
                    }}
                  >
                    Logout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
