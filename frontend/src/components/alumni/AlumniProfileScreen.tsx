import { AlumniScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { 
  User, Mail, Phone, Building2, Briefcase, MapPin,
  Award, Code, Edit2, Save, Star, LogOut,
  Settings, HelpCircle, Moon, Sun, AlertCircle
} from 'lucide-react';
import { AlumniBottomNav } from './AlumniBottomNav';
import { getThemeClasses } from '../utils/themeUtils';
import { useState } from 'react';

interface AlumniProfileScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
  theme: Theme;
  onLogout?: () => void;
  onThemeChange?: (theme: Theme) => void;
}

export function AlumniProfileScreen({ navigateTo, theme, onLogout, onThemeChange }: AlumniProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const tc = getThemeClasses(theme);

  const skills = ['Machine Learning', 'Python', 'System Design', 'Leadership', 'Product Strategy'];
  const mentorshipAreas = ['Career Guidance', 'Technical Skills', 'Interview Prep', 'Networking'];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl ${tc.text}`}>My Profile</h1>
          <Button 
            size="sm"
            className="h-9 rounded-lg text-white shadow-md"
            style={{ background: tc.gradient.purple }}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <><Save className="w-4 h-4 mr-1" /> Save</> : <><Edit2 className="w-4 h-4 mr-1" /> Edit</>}
          </Button>
        </div>

        {/* Profile Picture & Info */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl shadow-lg" style={{
                background: tc.gradient.purple
              }}>
                SC
              </div>
              <div className="flex-1">
                {isEditing ? (
                  <Input 
                    defaultValue="Dr. Sarah Chen"
                    className={`${tc.input} h-10 rounded-lg mb-2`}
                  />
                ) : (
                  <h2 className={`text-xl mb-1 ${tc.text}`}>Dr. Sarah Chen</h2>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={`px-3 py-1 border ${tc.badge.purple}`}>
                    Alumni Mentor
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#ffc107] fill-[#ffc107]" />
                    <span className={`text-sm ${tc.text}`}>4.9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Briefcase className="w-4 h-4" style={{ color: tc.accentPurple }} />
                {isEditing ? (
                  <Input 
                    defaultValue="Senior ML Engineer"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>Senior ML Engineer</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4" style={{ color: tc.accentPurple }} />
                {isEditing ? (
                  <Input 
                    defaultValue="Google"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>Google</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" style={{ color: tc.accentPurple }} />
                {isEditing ? (
                  <Input 
                    defaultValue="Mountain View, CA"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>Mountain View, CA</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" style={{ color: tc.accentPurple }} />
                {isEditing ? (
                  <Input 
                    defaultValue="sarah.chen@email.com"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>sarah.chen@email.com</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" style={{ color: tc.accentPurple }} />
                {isEditing ? (
                  <Input 
                    defaultValue="+1 (555) 987-6543"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>+1 (555) 987-6543</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expertise */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5" style={{ color: tc.accentPurple }} />
                <h3 className={`text-sm ${tc.text}`}>Technical Expertise</h3>
              </div>
              {isEditing && (
                <Button variant="ghost" size="sm" className="h-8 text-xs" style={{ color: tc.accentPurple }}>
                  + Add Skill
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <Badge
                  key={idx}
                  className={`px-3 py-1 border ${tc.badge.purple}`}
                >
                  {skill}
                  {isEditing && <span className="ml-2 cursor-pointer">×</span>}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Mentorship Areas */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: tc.accentPurple }} />
                <h3 className={`text-sm ${tc.text}`}>Mentorship Areas</h3>
              </div>
              {isEditing && (
                <Button variant="ghost" size="sm" className="h-8 text-xs" style={{ color: tc.accentPurple }}>
                  + Add Area
                </Button>
              )}
            </div>
            <div className="space-y-2">
              {mentorshipAreas.map((area, idx) => (
                <div key={idx} className={`p-3 rounded-xl flex items-center justify-between border ${tc.background.light}`}>
                  <span className={`text-sm ${tc.text}`}>• {area}</span>
                  {isEditing && (
                    <button className={tc.textMuted}>×</button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <h3 className={`text-sm mb-4 ${tc.text}`}>Mentorship Impact</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl mb-1" style={{ color: tc.accentPurple }}>47</p>
                <p className={`text-xs ${tc.textMuted}`}>Students Helped</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1" style={{ color: tc.accentPurple }}>156</p>
                <p className={`text-xs ${tc.textMuted}`}>Total Sessions</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-5 h-5 text-[#ffc107] fill-[#ffc107]" />
                  <p className="text-2xl" style={{ color: tc.accentPurple }}>4.9</p>
                </div>
                <p className={`text-xs ${tc.textMuted}`}>Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Settings Section */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5" style={{ color: tc.accentPurple }} />
              <h3 className={`text-sm ${tc.text}`}>Account Settings</h3>
            </div>
            
            {/* Theme Toggle */}
            <div className="mb-4">
              <div className={`p-4 rounded-xl border ${tc.background.light}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {theme === 'dark' ? (
                      <Moon className="w-5 h-5" style={{ color: tc.accentPurple }} />
                    ) : (
                      <Sun className="w-5 h-5" style={{ color: tc.accentPurple }} />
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
            </div>

            {/* Notifications */}
            <div className={`p-4 rounded-xl border ${tc.background.light}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${tc.text}`}>Notifications</p>
                  <p className={`text-xs ${tc.textMuted}`}>Email & push notifications</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help & Support Section */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5" style={{ color: tc.accentPurple }} />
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

      {/* Bottom Navigation */}
      <AlumniBottomNav 
        currentScreen="profile" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}