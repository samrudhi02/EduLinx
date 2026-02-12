import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Lock, CheckCircle2, Circle, Trophy,
  Code, Laptop, Brain, GraduationCap, Rocket, Play
} from 'lucide-react';

interface CareerPreparationScreenProps {
  navigateTo: (screen: Screen) => void;
}

export function CareerPreparationScreen({ navigateTo }: CareerPreparationScreenProps) {
  const tracks = [
    {
      title: 'Web Development',
      icon: Laptop,
      color: 'from-blue-500 to-blue-600',
      progress: 65,
      totalTasks: 24,
      completedTasks: 16,
      locked: false
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      progress: 40,
      totalTasks: 30,
      completedTasks: 12,
      locked: false
    },
    {
      title: 'Data Structures & Algorithms',
      icon: Code,
      color: 'from-green-500 to-green-600',
      progress: 55,
      totalTasks: 40,
      completedTasks: 22,
      locked: false
    },
    {
      title: 'System Design',
      icon: Rocket,
      color: 'from-orange-500 to-orange-600',
      progress: 0,
      totalTasks: 20,
      completedTasks: 0,
      locked: true
    },
    {
      title: 'GATE Preparation',
      icon: GraduationCap,
      color: 'from-indigo-500 to-indigo-600',
      progress: 30,
      totalTasks: 35,
      completedTasks: 11,
      locked: false
    }
  ];

  const currentTrackTasks = [
    {
      title: 'React Hooks Deep Dive',
      status: 'completed',
      difficulty: 'Medium',
      xp: 150,
      locked: false
    },
    {
      title: 'State Management with Redux',
      status: 'completed',
      difficulty: 'Medium',
      xp: 200,
      locked: false
    },
    {
      title: 'Build a REST API',
      status: 'in-progress',
      difficulty: 'Hard',
      xp: 300,
      locked: false
    },
    {
      title: 'Authentication & Authorization',
      status: 'locked',
      difficulty: 'Hard',
      xp: 250,
      locked: true
    },
    {
      title: 'Deploy to Production',
      status: 'locked',
      difficulty: 'Medium',
      xp: 200,
      locked: true
    }
  ];

  const milestones = [
    { level: 1, title: 'Basics Complete', achieved: true },
    { level: 2, title: 'Intermediate', achieved: true },
    { level: 3, title: 'Advanced', achieved: false },
    { level: 4, title: 'Expert', achieved: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-2xl mb-1">Career Preparation</h1>
            <p className="text-purple-100 text-sm">Structured learning paths</p>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Career Tracks */}
        <div className="mb-6">
          <h3 className="mb-4">Your Learning Tracks</h3>
          <div className="space-y-4">
            {tracks.map((track, idx) => (
              <Card 
                key={idx}
                className={`border-0 shadow-lg ${
                  track.locked ? 'opacity-60' : 'cursor-pointer hover:shadow-xl transition-shadow'
                }`}
              >
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-r ${track.color} p-4 rounded-t-xl`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <track.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">{track.title}</h4>
                        <p className="text-white/80 text-xs">
                          {track.completedTasks} of {track.totalTasks} tasks
                        </p>
                      </div>
                      {track.locked && (
                        <Lock className="w-5 h-5 text-white/60" />
                      )}
                    </div>
                    <Progress 
                      value={track.progress} 
                      className="h-2 bg-white/20"
                    />
                  </div>
                  <div className="p-4 bg-white rounded-b-xl flex items-center justify-between">
                    <span className="text-sm text-gray-600">{track.progress}% Complete</span>
                    {!track.locked && (
                      <Button size="sm" variant="ghost" className="text-purple-600">
                        Continue
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Current Track - Detailed View */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Web Development Track</h3>
            <Badge className="bg-blue-100 text-blue-700 border-0">
              In Progress
            </Badge>
          </div>

          {/* Milestones */}
          <Card className="border-0 shadow-lg mb-4">
            <CardContent className="p-5">
              <h4 className="text-sm mb-4 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-600" />
                Milestones
              </h4>
              <div className="flex items-center justify-between">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${
                      milestone.achieved
                        ? 'bg-gradient-to-br from-purple-500 to-blue-500 border-purple-200'
                        : 'bg-gray-100 border-gray-200'
                    }`}>
                      {milestone.achieved ? (
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div className="text-center">
                      <p className={`text-xs ${
                        milestone.achieved ? 'text-purple-600' : 'text-gray-400'
                      }`}>
                        Level {milestone.level}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{milestone.title}</p>
                    </div>
                    {idx < milestones.length - 1 && (
                      <div className={`absolute h-1 w-12 -mt-16 ml-12 ${
                        milestones[idx + 1].achieved ? 'bg-purple-500' : 'bg-gray-200'
                      }`} style={{ width: '2rem' }} />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Task List */}
          <div className="space-y-3">
            {currentTrackTasks.map((task, idx) => (
              <Card 
                key={idx}
                className={`border-0 shadow-md ${
                  task.locked ? 'opacity-60' : 'cursor-pointer hover:shadow-lg transition-shadow'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      task.status === 'completed'
                        ? 'bg-green-100'
                        : task.status === 'in-progress'
                        ? 'bg-blue-100'
                        : 'bg-gray-100'
                    }`}>
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : task.locked ? (
                        <Lock className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm mb-1 truncate">{task.title}</h4>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge 
                          variant="outline" 
                          className={`text-xs px-2 py-0.5 ${
                            task.difficulty === 'Hard'
                              ? 'border-red-300 text-red-700'
                              : task.difficulty === 'Medium'
                              ? 'border-orange-300 text-orange-700'
                              : 'border-green-300 text-green-700'
                          }`}
                        >
                          {task.difficulty}
                        </Badge>
                        <span className="text-xs text-gray-500">+{task.xp} XP</span>
                      </div>
                      
                      {task.status === 'in-progress' && (
                        <div className="mt-2">
                          <Progress value={60} className="h-1.5" />
                          <p className="text-xs text-gray-500 mt-1">60% complete</p>
                        </div>
                      )}
                    </div>

                    {!task.locked && (
                      <Button 
                        size="sm"
                        variant={task.status === 'completed' ? 'outline' : 'default'}
                        className={
                          task.status === 'completed'
                            ? 'border-gray-300'
                            : task.status === 'in-progress'
                            ? 'bg-blue-600'
                            : 'bg-purple-600'
                        }
                      >
                        {task.status === 'completed' ? (
                          'Review'
                        ) : task.status === 'in-progress' ? (
                          <>
                            <Play className="w-4 h-4 mr-1" />
                            Continue
                          </>
                        ) : (
                          'Start'
                        )}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Daily Challenge */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-orange-50">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm mb-1">Daily Challenge</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Solve 3 coding problems to earn bonus XP
                </p>
                <div className="flex items-center gap-2">
                  <Progress value={66} className="flex-1 h-2" />
                  <span className="text-xs text-gray-600">2/3</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
