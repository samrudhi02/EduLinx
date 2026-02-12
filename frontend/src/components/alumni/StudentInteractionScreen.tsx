import { AlumniScreen } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Progress } from '../ui/progress';
import { 
  ArrowLeft, MessageCircle, Video, Phone,
  TrendingUp, FileText, Calendar, Target, Send
} from 'lucide-react';

interface StudentInteractionScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
}

export function StudentInteractionScreen({ navigateTo }: StudentInteractionScreenProps) {
  const students = [
    {
      name: 'Emma Wilson',
      avatar: 'EW',
      major: 'Computer Science',
      startDate: 'Nov 2025',
      sessions: 8,
      progress: 75,
      goals: ['Land FAANG internship', 'Master system design'],
      lastMessage: 'Thanks for the resume feedback!',
      unread: 2
    },
    {
      name: 'John Davis',
      avatar: 'JD',
      major: 'Data Science',
      startDate: 'Dec 2025',
      sessions: 3,
      progress: 40,
      goals: ['Learn ML fundamentals', 'Build portfolio'],
      lastMessage: 'Can we schedule our next session?',
      unread: 1
    },
    {
      name: 'Lisa Park',
      avatar: 'LP',
      major: 'Software Engineering',
      startDate: 'Oct 2025',
      sessions: 12,
      progress: 85,
      goals: ['Interview preparation', 'Salary negotiation'],
      lastMessage: 'Got the offer! Thank you so much!',
      unread: 0
    }
  ];

  const [selectedStudent, setSelectedStudent] = useState(students[0]);

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Decorative Background */}
      <div className="absolute bottom-20 right-0 w-48 h-48 rounded-full" style={{
        background: 'radial-gradient(circle, rgba(212, 180, 150, 0.15), transparent)',
        filter: 'blur(70px)'
      }} />

      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 glass-card rounded-xl flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 text-[#a67c52]" />
          </button>
          <div>
            <h1 className="text-[#4a3f35] text-2xl mb-1">My Students</h1>
            <p className="text-[#8b7d6b] text-sm">{students.length} active mentees</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Students List */}
        <div className="space-y-3 mb-6">
          {students.map((student, idx) => (
            <Card 
              key={idx}
              className={`glass-card border-0 shadow-md rounded-2xl overflow-hidden cursor-pointer transition-all ${
                selectedStudent.name === student.name ? 'ring-2' : ''
              }`}
              style={selectedStudent.name === student.name ? {
                ringColor: '#a67c52'
              } : {}}
              onClick={() => setSelectedStudent(student)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-md" style={{
                      background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                    }}>
                      {student.avatar}
                    </div>
                    {student.unread > 0 && (
                      <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center p-0 text-xs text-white border-2 border-white shadow-md" style={{
                        background: 'linear-gradient(135deg, #c44536 0%, #d65a4a 100%)'
                      }}>
                        {student.unread}
                      </Badge>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm text-[#4a3f35] truncate">{student.name}</h4>
                    <p className="text-xs text-[#8b7d6b] truncate">{student.lastMessage}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#8b7d6b] mb-1">{student.sessions} sessions</p>
                    <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{
                      background: 'rgba(166, 124, 82, 0.2)'
                    }}>
                      <div 
                        className="h-full rounded-full"
                        style={{
                          width: `${student.progress}%`,
                          background: 'linear-gradient(90deg, #a67c52 0%, #c9a876 100%)'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Student Details */}
        <Card className="glass-card border-0 shadow-xl rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl shrink-0 shadow-md" style={{
                background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
              }}>
                {selectedStudent.avatar}
              </div>
              <div className="flex-1">
                <h3 className="text-[#4a3f35] mb-1">{selectedStudent.name}</h3>
                <p className="text-sm text-[#8b7d6b] mb-2">{selectedStudent.major}</p>
                <div className="flex items-center gap-3 text-xs text-[#8b7d6b]">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Since {selectedStudent.startDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Video className="w-3 h-3" />
                    <span>{selectedStudent.sessions} sessions</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Options */}
            <div className="flex gap-2 mb-4">
              <Button 
                className="flex-1 rounded-xl text-white shadow-md"
                style={{
                  background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Message
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 rounded-xl border-[rgba(166,124,82,0.3)] text-[#a67c52]"
              >
                <Video className="w-4 h-4 mr-2" />
                Schedule
              </Button>
            </div>

            {/* Progress Overview */}
            <div className="p-4 rounded-xl glass mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#4a3f35]">Overall Progress</span>
                <span className="text-sm text-[#a67c52]">{selectedStudent.progress}%</span>
              </div>
              <Progress value={selectedStudent.progress} className="h-2 mb-2" />
              <p className="text-xs text-[#8b7d6b]">
                {selectedStudent.progress >= 70 ? 'Excellent progress!' : 'Making good progress'}
              </p>
            </div>

            {/* Goals */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-[#a67c52]" />
                <h4 className="text-sm text-[#4a3f35]">Career Goals</h4>
              </div>
              <div className="space-y-2">
                {selectedStudent.goals.map((goal, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded-lg glass">
                    <div className="w-5 h-5 rounded border-2 border-[#a67c52] flex items-center justify-center shrink-0">
                      {idx === 0 && <div className="w-2 h-2 bg-[#a67c52] rounded-sm" />}
                    </div>
                    <span className="text-sm text-[#4a3f35]">{goal}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mentoring Notes */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-[#a67c52]" />
              <h3 className="text-sm text-[#4a3f35]">Mentoring Notes</h3>
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="p-3 rounded-xl glass">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#8b7d6b]">Session #8 - Dec 12</span>
                  <Badge className="text-xs px-2 py-0.5 bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-0">
                    Resume Review
                  </Badge>
                </div>
                <p className="text-sm text-[#4a3f35]">
                  Reviewed resume. Suggested adding quantifiable metrics to project descriptions. 
                  Student is making excellent progress with technical skills.
                </p>
              </div>
              
              <div className="p-3 rounded-xl glass">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#8b7d6b]">Session #7 - Dec 5</span>
                  <Badge className="text-xs px-2 py-0.5 bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-0">
                    Career Guidance
                  </Badge>
                </div>
                <p className="text-sm text-[#4a3f35]">
                  Discussed FAANG interview process. Shared personal experiences and tips for system design rounds.
                </p>
              </div>
            </div>

            {/* Add New Note */}
            <div className="space-y-3">
              <Textarea 
                placeholder="Add notes from your latest interaction..."
                className="glass border-[rgba(166,124,82,0.2)] rounded-xl text-[#4a3f35] min-h-[100px] resize-none"
              />
              <Button 
                className="w-full rounded-xl text-white shadow-md"
                style={{
                  background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Save Note
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#a67c52]" />
              <h3 className="text-sm text-[#4a3f35]">Progress Metrics</h3>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-xl text-[#a67c52] mb-1">{selectedStudent.sessions}</p>
                <p className="text-xs text-[#8b7d6b]">Sessions</p>
              </div>
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-xl text-[#a67c52] mb-1">{selectedStudent.progress}%</p>
                <p className="text-xs text-[#8b7d6b]">Complete</p>
              </div>
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-xl text-[#a67c52] mb-1">{selectedStudent.goals.length}</p>
                <p className="text-xs text-[#8b7d6b]">Goals</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function useState<T>(initialValue: T): [T, (value: T) => void] {
  return [initialValue, () => {}] as any;
}
