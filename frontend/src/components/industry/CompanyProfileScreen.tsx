import { IndustryScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Building2, MapPin, Users, Globe, Edit2 } from 'lucide-react';
import { BottomNav } from './BottomNav';

interface CompanyProfileScreenProps {
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function CompanyProfileScreen({ navigateTo, theme }: CompanyProfileScreenProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          input: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-gray-100',
          accent: '#4caf50'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          input: 'bg-gray-50 border-gray-200 text-gray-900',
          accent: '#4caf50'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          input: 'glass border-[rgba(166,124,82,0.2)] text-[#4a3f35]',
          accent: '#4caf50'
        };
    }
  };

  const tc = getThemeClasses();

  const skillRequirements = [
    'Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning',
    'AWS', 'Docker', 'System Design', 'Data Structures'
  ];

  const hiringPreferences = [
    { label: 'Preferred Batch', value: '2024, 2025' },
    { label: 'Min Experience', value: 'Freshers Welcome' },
    { label: 'Work Mode', value: 'Hybrid' },
    { label: 'Location', value: 'Bangalore, Mumbai' }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Company Profile</h1>
            <p className={`text-sm ${tc.textMuted}`}>Manage your company details</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Company Overview */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg" style={{
                background: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
              }}>
                <Building2 className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className={`${tc.text} mb-1`}>TechCorp Solutions</h2>
                <p className={`text-sm ${tc.textMuted} mb-2`}>Technology & Software</p>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" style={{ color: tc.accent }} />
                    <span className={tc.textMuted}>Bangalore, India</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" style={{ color: tc.accent }} />
                    <span className={tc.textMuted}>500+ employees</span>
                  </div>
                </div>
              </div>
              <Button size="sm" variant="ghost" style={{ color: tc.accent }}>
                <Edit2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="pt-4 border-t" style={{
              borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.15)'
            }}>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4" style={{ color: tc.accent }} />
                <a href="#" className="text-sm" style={{ color: tc.accent }}>www.techcorp.com</a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* About Company */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm ${tc.text}`}>About Company</h3>
              <Button variant="ghost" size="sm" className="text-xs h-auto p-0 hover:bg-transparent" style={{ color: tc.accent }}>
                Edit
              </Button>
            </div>
            <Textarea 
              defaultValue="TechCorp Solutions is a leading technology company specializing in AI, cloud computing, and enterprise software. We're committed to innovation and fostering talent from top institutions."
              className={`${tc.input} rounded-xl min-h-[100px] resize-none`}
              readOnly
            />
          </CardContent>
        </Card>

        {/* Industry Domain */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm ${tc.text}`}>Industry Domain</h3>
              <Button variant="ghost" size="sm" className="text-xs h-auto p-0 hover:bg-transparent" style={{ color: tc.accent }}>
                Edit
              </Button>
            </div>
            <div className="space-y-3">
              <div>
                <label className={`text-sm mb-1.5 block ${tc.text}`}>Primary Industry</label>
                <Input 
                  defaultValue="Information Technology"
                  className={`${tc.input} h-12 rounded-xl`}
                  readOnly
                />
              </div>
              <div>
                <label className={`text-sm mb-1.5 block ${tc.text}`}>Sub-sectors</label>
                <Input 
                  defaultValue="Cloud Computing, AI/ML, SaaS"
                  className={`${tc.input} h-12 rounded-xl`}
                  readOnly
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hiring Preferences */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm ${tc.text}`}>Hiring Preferences</h3>
              <Button variant="ghost" size="sm" className="text-xs h-auto p-0 hover:bg-transparent" style={{ color: tc.accent }}>
                Edit
              </Button>
            </div>
            <div className="space-y-3">
              {hiringPreferences.map((pref, idx) => (
                <div key={idx} className={`flex justify-between p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <span className={`text-sm ${tc.textMuted}`}>{pref.label}</span>
                  <span className={`text-sm ${tc.text}`}>{pref.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Requirements */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm ${tc.text}`}>Skill Requirements</h3>
              <Button variant="ghost" size="sm" className="text-xs h-auto p-0 hover:bg-transparent" style={{ color: tc.accent }}>
                Edit
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillRequirements.map((skill, idx) => (
                <Badge
                  key={idx}
                  className={`px-3 py-1.5 border ${
                    theme === 'dark' 
                      ? 'bg-[rgba(76,175,80,0.1)] text-green-300 border-[rgba(76,175,80,0.3)]'
                      : theme === 'light'
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : 'bg-[rgba(76,175,80,0.1)] text-[#4caf50] border-[rgba(76,175,80,0.3)]'
                  }`}
                >
                  {skill}
                </Badge>
              ))}
              <Badge
                variant="outline"
                className="border-dashed px-3 py-1.5 cursor-pointer hover:border-current"
                style={{ 
                  borderColor: tc.accent,
                  color: tc.accent
                }}
              >
                + Add Skill
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="profile" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
