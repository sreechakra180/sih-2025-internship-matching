import React, { useState } from 'react';
import { Building2, Users, Target, BarChart3, Brain, TrendingUp, Plus, Filter } from 'lucide-react';
import CandidateAnalytics from './company/CandidateAnalytics';
import DiversityMetrics from './company/DiversityMetrics';
import ProjectManagement from './company/ProjectManagement';
import MatchingEngine from './company/MatchingEngine';

interface User {
  id: string;
  email: string;
  role: string;
  name: string;
}

interface CompanyDashboardProps {
  user: User;
}

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { key: 'overview', label: 'Overview', icon: Target },
    { key: 'projects', label: 'Projects', icon: Building2 },
    { key: 'candidates', label: 'Candidates', icon: Users },
    { key: 'matching', label: 'AI Matching', icon: Brain },
    { key: 'diversity', label: 'Diversity', icon: BarChart3 }
  ];

  const stats = [
    { label: 'Active Projects', value: 8, color: 'from-blue-500 to-blue-600' },
    { label: 'Candidate Pool', value: 1247, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Match Quality', value: 96, suffix: '%', color: 'from-purple-500 to-purple-600' },
    { label: 'Diversity Score', value: 92, suffix: '%', color: 'from-orange-500 to-orange-600' }
  ];

  const activeProjects = [
    {
      id: 1,
      title: 'ML Platform Development',
      candidates: 23,
      matchQuality: 94,
      diversityScore: 89,
      status: 'Active Matching'
    },
    {
      id: 2,
      title: 'Frontend React App',
      candidates: 45,
      matchQuality: 91,
      diversityScore: 95,
      status: 'Review Phase'
    },
    {
      id: 3,
      title: 'Data Pipeline Enhancement',
      candidates: 18,
      matchQuality: 88,
      diversityScore: 87,
      status: 'Active Matching'
    }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}{stat.suffix || ''}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Projects */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Active Projects</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>New Project</span>
            </button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {activeProjects.map((project) => (
            <div key={project.id} className="p-5 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{project.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === 'Active Matching' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {project.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Candidates</p>
                  <p className="font-semibold text-gray-900">{project.candidates}</p>
                </div>
                <div>
                  <p className="text-gray-600">Match Quality</p>
                  <p className="font-semibold text-emerald-600">{project.matchQuality}%</p>
                </div>
                <div>
                  <p className="text-gray-600">Diversity Score</p>
                  <p className="font-semibold text-purple-600">{project.diversityScore}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-purple-500 rounded-xl">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Insights</h3>
            <p className="text-gray-600 mb-4">Our fairness-first AI has analyzed your hiring patterns:</p>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>96% bias-free matching achieved across all projects</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Diversity increased by 23% with AI recommendations</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Match quality improved by 18% over traditional methods</span>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Company Dashboard</h1>
          <p className="text-gray-600">AI-powered recruitment with fairness at its core</p>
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
          {activeTab === 'projects' && <ProjectManagement />}
          {activeTab === 'candidates' && <CandidateAnalytics />}
          {activeTab === 'matching' && <MatchingEngine />}
          {activeTab === 'diversity' && <DiversityMetrics />}
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
