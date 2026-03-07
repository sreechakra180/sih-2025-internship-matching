import React, { useState, useEffect } from 'react';
import { User, Target, TrendingUp, Brain, Star, ChevronRight, Sparkles, Award, Users, BookOpen } from 'lucide-react';
import ProfileBuilder from './student/ProfileBuilder';
import MatchExplorer from './student/MatchExplorer';
import SkillAnalysis from './student/SkillAnalysis';
import ApplicationTracker from './student/ApplicationTracker';

interface User {
  id: string;
  email: string;
  role: string;
  name: string;
}

interface StudentDashboardProps {
  user: User;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [profileCompleteness, setProfileCompleteness] = useState(0);
  const [matchingScore, setMatchingScore] = useState(0);

  useEffect(() => {
    // Simulate loading profile data
    setTimeout(() => {
      setProfileCompleteness(87);
      setMatchingScore(94);
    }, 1000);
  }, []);

  const tabs = [
    { key: 'overview', label: 'Overview', icon: Target },
    { key: 'profile', label: 'Profile Builder', icon: User },
    { key: 'matches', label: 'AI Matches', icon: Brain },
    { key: 'skills', label: 'Skill Analysis', icon: TrendingUp },
    { key: 'applications', label: 'Applications', icon: Award }
  ];

  const quickStats = [
    { label: 'Profile Completeness', value: profileCompleteness, suffix: '%', color: 'from-blue-500 to-blue-600' },
    { label: 'AI Match Score', value: matchingScore, suffix: '%', color: 'from-emerald-500 to-emerald-600' },
    { label: 'Active Applications', value: 12, suffix: '', color: 'from-purple-500 to-purple-600' },
    { label: 'Skill Parameters', value: 10847, suffix: '+', color: 'from-orange-500 to-orange-600' }
  ];

  const recentMatches = [
    {
      id: 1,
      company: 'Google',
      position: 'ML Engineer Intern',
      matchScore: 96,
      skills: ['Python', 'TensorFlow', 'Computer Vision'],
      fairnessScore: 98
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Cloud Developer Intern',
      matchScore: 94,
      skills: ['Azure', 'React', 'Node.js'],
      fairnessScore: 97
    },
    {
      id: 3,
      company: 'Meta',
      position: 'Data Science Intern',
      matchScore: 92,
      skills: ['Python', 'SQL', 'Statistics'],
      fairnessScore: 96
    }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}{stat.suffix}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <Sparkles className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI-Recommended Matches */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">AI-Recommended Matches</h2>
            <button 
              onClick={() => setActiveTab('matches')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {recentMatches.map((match) => (
            <div key={match.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{match.position}</h3>
                  <span className="text-gray-500">at</span>
                  <span className="font-medium text-blue-600">{match.company}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {match.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Brain className="h-4 w-4" />
                    <span>Match: {match.matchScore}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4" />
                    <span>Fairness: {match.fairnessScore}%</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Profile Enhancement Suggestions */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-blue-500 rounded-xl">
            <Target className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Enhancement Suggestions</h3>
            <p className="text-gray-600 mb-4">Our AI has identified areas to boost your profile scoring:</p>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Add 3 more certifications to reach 90% completeness</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Complete behavioral assessment for +15% match accuracy</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Update GitHub activity for better skill validation</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user.name}! 👋</h1>
          <p className="text-gray-600">Your AI-powered internship journey continues here</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center space-x-2 px-6 py-4 whitespace-nowrap border-b-2 transition-all duration-200 ${
                    isActive 
                      ? 'border-blue-500 text-blue-600 bg-blue-50' 
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'profile' && <ProfileBuilder />}
          {activeTab === 'matches' && <MatchExplorer />}
          {activeTab === 'skills' && <SkillAnalysis />}
          {activeTab === 'applications' && <ApplicationTracker />}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
