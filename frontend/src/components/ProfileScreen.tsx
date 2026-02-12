import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, Upload, FileText, Star, TrendingUp,
  Edit2, CheckCircle2, Clock, Award, Target
} from 'lucide-react';

interface ProfileScreenProps {
  navigateTo: (screen: Screen) => void;
}

export function ProfileScreen({ navigateTo }: ProfileScreenProps) {
  const skills = ['React', 'Python', 'Machine Learning', 'Node.js', 'SQL'];
  const interests = ['AI/ML', 'Web Development', 'Data Science'];
  const resumeScore = 75;
  
  const resumeHistory = [
    { version: 'v3', date: '2 days ago', score: 75, status: 'current' },
    { version: 'v2', date: '1 week ago', score: 68, status: 'previous' },
    { version: 'v1', date: '2 weeks ago', score: 52, status: 'previous' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 pt-8 pb-20 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-2xl">My Profile</h1>
        </div>
      </div>

      <div className="px-6 -mt-12">
        {/* Profile Card */}
        <Card className="border-0 shadow-xl mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-3xl shrink-0">
                A
              </div>
              <div className="flex-1">
                <h2 className="mb-1">Alex Johnson</h2>
                <p className="text-sm text-gray-600 mb-2">Computer Science • 3rd Year</p>
                <p className="text-sm text-gray-500">University of Technology</p>
              </div>
              <Button size="sm" variant="ghost" className="text-purple-600">
                <Edit2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl text-purple-600 mb-1">2.4K</p>
                <p className="text-xs text-gray-500">XP Points</p>
              </div>
              <div className="text-center">
                <p className="text-2xl text-blue-600 mb-1">7</p>
                <p className="text-xs text-gray-500">Level</p>
              </div>
              <div className="text-center">
                <p className="text-2xl text-orange-600 mb-1">12</p>
                <p className="text-xs text-gray-500">Day Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Skills</h3>
              <Button variant="ghost" size="sm" className="text-xs text-purple-600 h-auto p-0">
                Edit
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <Badge
                  key={idx}
                  className="bg-purple-100 text-purple-700 border-0 px-3 py-1.5"
                >
                  {skill}
                </Badge>
              ))}
              <Badge
                variant="outline"
                className="border-dashed border-purple-300 text-purple-600 px-3 py-1.5 cursor-pointer"
              >
                + Add Skill
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Interests Section */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Interests</h3>
              <Button variant="ghost" size="sm" className="text-xs text-purple-600 h-auto p-0">
                Edit
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest, idx) => (
                <Badge
                  key={idx}
                  className="bg-blue-100 text-blue-700 border-0 px-3 py-1.5"
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Career Goals */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-sm">Career Goal</h3>
                <p className="text-xs text-gray-500">Your aspiration</p>
              </div>
            </div>
            <Input 
              placeholder="e.g., Software Engineer at FAANG"
              className="bg-gray-50 border-gray-200 rounded-xl"
              defaultValue="Machine Learning Engineer"
            />
          </CardContent>
        </Card>

        {/* Resume Management */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm">Resume</h3>
                  <p className="text-xs text-gray-500">alex_resume_v3.pdf</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="rounded-xl">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>

            {/* Resume Score */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-purple-600" />
                  <span className="text-sm">Resume Score</span>
                </div>
                <span className="text-2xl text-purple-600">{resumeScore}%</span>
              </div>
              <Progress value={resumeScore} className="h-2 mb-2" />
              <p className="text-xs text-gray-600">Good! Add more projects to improve your score.</p>
            </div>

            {/* Resume Evolution */}
            <div>
              <h4 className="text-sm mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-gray-600" />
                Resume Evolution
              </h4>
              <div className="space-y-3">
                {resumeHistory.map((item, idx) => (
                  <div 
                    key={idx}
                    className={`flex items-center gap-3 p-3 rounded-xl border ${
                      item.status === 'current' 
                        ? 'border-purple-200 bg-purple-50' 
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      item.status === 'current' 
                        ? 'bg-purple-600' 
                        : 'bg-gray-300'
                    }`}>
                      {item.status === 'current' ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <Clock className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm">{item.version}</p>
                        {item.status === 'current' && (
                          <Badge className="bg-purple-600 text-white text-xs px-2 py-0">Current</Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                    <div className={`text-right ${
                      item.status === 'current' ? 'text-purple-600' : 'text-gray-600'
                    }`}>
                      <p className="text-sm">{item.score}%</p>
                      {idx < resumeHistory.length - 1 && (
                        <p className="text-xs text-green-600">
                          +{item.score - resumeHistory[idx + 1].score}%
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-sm">Achievements</h3>
                <p className="text-xs text-gray-500">8 unlocked</p>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((_, idx) => (
                <div 
                  key={idx}
                  className="aspect-square bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center"
                >
                  <Award className="w-6 h-6 text-white" />
                </div>
              ))}
            </div>
            
            <Button 
              variant="ghost" 
              className="w-full mt-4 text-purple-600"
              onClick={() => navigateTo('gamification')}
            >
              View All Achievements
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
