import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { 
  User, Mail, Phone, Building2, MapPin, Calendar,
  Briefcase, Code, Award, Edit2, Save, LogOut, 
  Settings, HelpCircle, Moon, Sun, AlertCircle
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';
import { useState } from 'react';

interface StudentProfileScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
  onLogout?: () => void;
  onThemeChange?: (theme: Theme) => void;
}

export function StudentProfileScreen({ navigateTo, theme, onLogout, onThemeChange }: StudentProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          input: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-gray-100',
          accent: '#2196f3',
          gradient: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)'
        };
      default: // light
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          input: 'bg-gray-50 border-gray-200 text-gray-900',
          accent: '#2196f3',
          gradient: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const skills = ['Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Data Structures'];
  const goals = ['Land ML Engineer Role', 'Complete 5 Projects', 'Master System Design'];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl ${tc.text}`}>My Profile</h1>
          <Button 
            size="sm"
            className="h-9 rounded-lg text-white shadow-md"
            style={{ background: tc.gradient }}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <><Save className="w-4 h-4 mr-1" /> Save</> : <><Edit2 className="w-4 h-4 mr-1" /> Edit</>}
          </Button>
        </div>

        {/* Profile Picture & Name */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl shadow-lg" style={{
                background: tc.gradient
              }}>
                PK
              </div>
              <div className="flex-1">
                {isEditing ? (
                  <Input 
                    defaultValue="Priya Kumar"
                    className={`${tc.input} h-10 rounded-lg mb-2`}
                  />
                ) : (
                  <h2 className={`text-xl mb-1 ${tc.text}`}>Priya Kumar</h2>
                )}
                <Badge className={`px-3 py-1 border ${
                  theme === 'dark' 
                    ? 'bg-[rgba(33,150,243,0.2)] text-blue-300 border-[rgba(33,150,243,0.3)]'
                    : 'bg-blue-50 text-blue-700 border-blue-200'
                }`}>
                  Computer Science • 2024
                </Badge>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" style={{ color: tc.accent }} />
                {isEditing ? (
                  <Input 
                    defaultValue="priya.kumar@college.edu"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>priya.kumar@college.edu</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" style={{ color: tc.accent }} />
                {isEditing ? (
                  <Input 
                    defaultValue="+1 (555) 123-4567"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>+1 (555) 123-4567</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4" style={{ color: tc.accent }} />
                {isEditing ? (
                  <Input 
                    defaultValue="Massachusetts Institute of Technology"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>Massachusetts Institute of Technology</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" style={{ color: tc.accent }} />
                {isEditing ? (
                  <Input 
                    defaultValue="Boston, MA"
                    className={`${tc.input} h-9 rounded-lg flex-1 text-sm`}
                  />
                ) : (
                  <span className={`text-sm ${tc.text}`}>Boston, MA</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4" style={{ color: tc.accent }} />
                <span className={`text-sm ${tc.text}`}>Graduation: May 2024</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Technical Skills</h3>
              </div>
              {isEditing && (
                <Button variant="ghost" size="sm" className="h-8 text-xs" style={{ color: tc.accent }}>
                  + Add Skill
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <Badge
                  key={idx}
                  className={`px-3 py-1 border ${
                    theme === 'dark' 
                      ? 'bg-[rgba(100,150,255,0.1)] text-blue-300 border-[rgba(100,150,255,0.3)]'
                      : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}
                >
                  {skill}
                  {isEditing && <span className="ml-2 cursor-pointer">×</span>}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Career Goals */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Career Goals</h3>
              </div>
              {isEditing && (
                <Button variant="ghost" size="sm" className="h-8 text-xs" style={{ color: tc.accent }}>
                  + Add Goal
                </Button>
              )}
            </div>
            <div className="space-y-2">
              {goals.map((goal, idx) => (
                <div key={idx} className={`p-3 rounded-xl flex items-center justify-between border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <span className={`text-sm ${tc.text}`}>• {goal}</span>
                  {isEditing && (
                    <button className={tc.textMuted}>×</button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resume Section */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Resume</h3>
              </div>
              <Badge className="text-xs px-3 py-1 text-white border-0 shadow-sm" style={{
                background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
              }}>
                85% Complete
              </Badge>
            </div>
            <p className={`text-sm ${tc.textMuted} mb-4`}>
              Your resume score is good! Upload an updated version to improve your AI matching.
            </p>
            <Button 
              className="w-full h-11 rounded-lg text-white shadow-md"
              style={{ background: tc.gradient }}
              onClick={() => navigateTo('resume')}
            >
              Manage Resume →
            </Button>
          </CardContent>
        </Card>

        {/* Account Settings Section */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Account Settings</h3>
            </div>
            
            {/* Theme Toggle */}
            <div className="mb-4">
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
            </div>

            {/* Notifications */}
            <div className={`p-4 rounded-xl border ${ 
              theme === 'dark'
                ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                : 'bg-gray-50 border-gray-200'
            }`}>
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
      <StudentBottomNav 
        currentScreen="profile" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}