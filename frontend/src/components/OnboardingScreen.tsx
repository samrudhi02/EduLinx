import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ChevronRight, Sparkles, Target, Users, TrendingUp } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const interests = [
    'Web Development', 'AI/ML', 'Data Science', 'Mobile Dev',
    'Cloud Computing', 'Cybersecurity', 'DevOps', 'Game Dev',
    'Blockchain', 'UI/UX Design'
  ];

  const goals = [
    'Internship', 'Full-time Job', 'Freelancing',
    'Startup', 'Higher Studies', 'Competitive Coding'
  ];

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="flex-1 flex flex-col">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl mb-2 text-gray-800">Welcome to EduLinX!</h2>
              <p className="text-gray-600 text-sm px-4">
                Your AI-powered career companion that connects you with alumni mentors and personalized learning paths
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-xl">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-sm mb-1">AI Career Guidance</h4>
                  <p className="text-xs text-gray-600">Get personalized recommendations based on your skills and goals</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-sm mb-1">Alumni Mentorship</h4>
                  <p className="text-xs text-gray-600">Connect with industry professionals from your university</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-xl">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-sm mb-1">Track Your Progress</h4>
                  <p className="text-xs text-gray-600">Gamified learning with XP, levels, and achievements</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex-1 flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl mb-2 text-gray-800">What interests you?</h2>
              <p className="text-gray-600 text-sm">
                Select areas you'd like to explore (choose multiple)
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {interests.map(interest => (
                <Badge
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  variant={selectedInterests.includes(interest) ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 text-sm ${
                    selectedInterests.includes(interest)
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0'
                      : 'border-gray-300 text-gray-700 hover:border-purple-400'
                  }`}
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex-1 flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl mb-2 text-gray-800">Career Goals</h2>
              <p className="text-gray-600 text-sm">
                What are you aiming for? (select all that apply)
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {goals.map(goal => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedGoals.includes(goal)
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 bg-white hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-800">{goal}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedGoals.includes(goal)
                        ? 'border-purple-600 bg-purple-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedGoals.includes(goal) && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6 bg-gradient-to-b from-white to-purple-50">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex gap-2 mb-2">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                i <= step ? 'bg-gradient-to-r from-purple-600 to-blue-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-gray-500 text-center">Step {step + 1} of 3</p>
      </div>

      {renderStep()}

      {/* Action Buttons */}
      <div className="mt-auto space-y-3">
        <Button
          onClick={handleNext}
          disabled={
            (step === 1 && selectedInterests.length === 0) ||
            (step === 2 && selectedGoals.length === 0)
          }
          className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl disabled:opacity-50"
        >
          <span>{step === 2 ? 'Get Started' : 'Continue'}</span>
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>

        {step > 0 && (
          <Button
            onClick={() => setStep(step - 1)}
            variant="ghost"
            className="w-full"
          >
            Back
          </Button>
        )}
      </div>
    </div>
  );
}
