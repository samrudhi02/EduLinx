import { useState } from 'react';
import { InstituteScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, Search, Filter, Check, X, 
  Shield, AlertCircle, Users, UserCheck, MoreVertical
} from 'lucide-react';

interface UserManagementScreenProps {
  navigateTo: (screen: InstituteScreen) => void;
  theme: Theme;
}

export function UserManagementScreen({ navigateTo, theme }: UserManagementScreenProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'active' | 'flagged'>('pending');

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          input: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-gray-100',
          accent: '#60a5fa',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          input: 'bg-gray-50 border-gray-200 text-gray-900',
          accent: '#3b82f6',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          input: 'glass border-[rgba(166,124,82,0.2)] text-[#4a3f35]',
          accent: '#a67c52',
          gradient: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const pendingUsers = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@student.edu', role: 'Student', batch: '2024', verified: false },
    { id: 2, name: 'Dr. Priya Patel', email: 'priya@company.com', role: 'Alumni', company: 'Google', verified: true },
    { id: 3, name: 'Amit Kumar', email: 'amit@student.edu', role: 'Student', batch: '2025', verified: false }
  ];

  const activeUsers = [
    { id: 1, name: 'Sarah Johnson', role: 'Student', status: 'Active', lastSeen: '2 hours ago' },
    { id: 2, name: 'Dr. Michael Chen', role: 'Alumni', status: 'Active', lastSeen: '1 day ago' }
  ];

  const flaggedContent = [
    { id: 1, user: 'Anonymous', type: 'Post', reason: 'Inappropriate content', reported: '3 days ago' },
    { id: 2, user: 'User123', type: 'Comment', reason: 'Spam', reported: '5 days ago' }
  ];

  const stats = [
    { label: 'Pending Approvals', value: pendingUsers.length, icon: Users },
    { label: 'Active Users', value: 2435, icon: UserCheck },
    { label: 'Flagged Content', value: flaggedContent.length, icon: AlertCircle }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`w-10 h-10 ${tc.card} border rounded-xl flex items-center justify-center shadow-lg`}
          >
            <ArrowLeft className="w-5 h-5" style={{ color: tc.accent }} />
          </button>
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>User Management</h1>
            <p className={`text-sm ${tc.textMuted}`}>Approve and manage users</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${tc.card} border rounded-xl p-3 shadow-md`}>
              <stat.icon className="w-4 h-4 mb-1" style={{ color: tc.accent }} />
              <p className="text-lg" style={{ color: tc.accent }}>{stat.value}</p>
              <p className={`text-xs ${tc.textMuted}`}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
          <Input 
            placeholder="Search users..."
            className={`${tc.input} h-12 rounded-xl pl-11 pr-11`}
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2">
            <Filter className="w-5 h-5" style={{ color: tc.accent }} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm ${
              activeTab === 'pending' ? 'text-white' : tc.textMuted
            } ${activeTab === 'pending' ? '' : `${tc.card} border`}`}
            style={activeTab === 'pending' ? { background: tc.gradient } : {}}
          >
            Pending ({pendingUsers.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm ${
              activeTab === 'active' ? 'text-white' : tc.textMuted
            } ${activeTab === 'active' ? '' : `${tc.card} border`}`}
            style={activeTab === 'active' ? { background: tc.gradient } : {}}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab('flagged')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm ${
              activeTab === 'flagged' ? 'text-white' : tc.textMuted
            } ${activeTab === 'flagged' ? '' : `${tc.card} border`}`}
            style={activeTab === 'flagged' ? { background: tc.gradient } : {}}
          >
            Flagged ({flaggedContent.length})
          </button>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Pending Approvals */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingUsers.map((user) => (
              <Card key={user.id} className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-md" style={{
                      background: tc.gradient
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`text-sm ${tc.text} truncate`}>{user.name}</h4>
                        {user.verified && (
                          <Shield className="w-4 h-4" style={{ color: '#4caf50' }} />
                        )}
                      </div>
                      <p className={`text-xs ${tc.textMuted} truncate mb-1`}>{user.email}</p>
                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs px-2 py-0.5 border ${
                          theme === 'dark' 
                            ? 'bg-[rgba(100,150,255,0.2)] text-blue-300 border-[rgba(100,150,255,0.3)]'
                            : theme === 'light'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-[rgba(166,124,82,0.3)]'
                        }`}>
                          {user.role}
                        </Badge>
                        {user.batch && (
                          <span className={`text-xs ${tc.textMuted}`}>Batch {user.batch}</span>
                        )}
                        {user.company && (
                          <span className={`text-xs ${tc.textMuted}`}>{user.company}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className={`flex-1 rounded-xl ${
                        theme === 'dark'
                          ? 'border-[rgba(255,100,100,0.3)] text-red-400 hover:bg-[rgba(255,100,100,0.1)]'
                          : theme === 'light'
                          ? 'border-red-300 text-red-700 hover:bg-red-50'
                          : 'border-[rgba(196,69,54,0.3)] text-[#c44536] hover:bg-[rgba(196,69,54,0.05)]'
                      }`}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                    <Button 
                      className="flex-1 rounded-xl text-white shadow-md"
                      style={{ background: tc.gradient }}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Active Users */}
        {activeTab === 'active' && (
          <div className="space-y-3">
            {activeUsers.map((user) => (
              <Card key={user.id} className={`${tc.card} border-0 shadow-md rounded-2xl overflow-hidden`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                      background: tc.gradient
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm ${tc.text} truncate`}>{user.name}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{user.role} • {user.lastSeen}</p>
                    </div>
                    <Badge className={`text-xs px-2 py-1 border-0 text-white shadow-sm`} style={{
                      background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                    }}>
                      {user.status}
                    </Badge>
                    <button>
                      <MoreVertical className="w-5 h-5" style={{ color: tc.accent }} />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Flagged Content */}
        {activeTab === 'flagged' && (
          <div className="space-y-4">
            {flaggedContent.map((item) => (
              <Card key={item.id} className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md" style={{
                      background: 'rgba(255, 152, 0, 0.2)'
                    }}>
                      <AlertCircle className="w-5 h-5 text-[#ff9800]" />
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-sm ${tc.text} mb-1`}>{item.type} by {item.user}</h4>
                      <p className={`text-xs ${tc.textMuted} mb-2`}>Reason: {item.reason}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Reported {item.reported}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1 rounded-xl border-[rgba(166,124,82,0.3)]"
                      style={{ color: tc.accent }}
                    >
                      Review
                    </Button>
                    <Button 
                      className="flex-1 rounded-xl text-white shadow-md"
                      style={{ background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)' }}
                    >
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
