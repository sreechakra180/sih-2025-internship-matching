import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Brain, Zap, BookOpen, Award } from 'lucide-react';

interface SkillData {
  name: string;
  current: number;
  target: number;
  gap: number;
  trend: string;
  marketDemand: number;
}

const SkillAnalysis: React.FC = () => {
  const [skillData, setSkillData] = useState<SkillData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('technical');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate AI analysis
    setTimeout(() => {
      const mockSkillData: SkillData[] = [
        { name: 'Python', current: 9, target: 9.5, gap: 0.5, trend: '+2.3%', marketDemand: 95 },
        { name: 'Machine Learning', current: 7, target: 9, gap: 2, trend: '+15.7%', marketDemand: 92 },
        { name: 'TensorFlow', current: 6.5, target: 8.5, gap: 2, trend: '+23.1%', marketDemand: 88 },
        { name: 'React', current: 8, target: 8.5, gap: 0.5, trend: '+5.2%', marketDemand: 85 },
        { name: 'Docker', current: 6, target: 8, gap: 2, trend: '+18.9%', marketDemand: 82 },
        { name: 'AWS', current: 5.5, target: 8, gap: 2.5, trend: '+28.4%', marketDemand: 90 }
      ];
      setSkillData(mockSkillData);
      setLoading(false);
    }, 1500);
  }, []);

  const skillCategories = [
    { key: 'technical', label: 'Technical Skills', icon: Target },
    { key: 'soft', label: 'Soft Skills', icon: Brain },
    { key: 'domain', label: 'Domain Knowledge', icon: BookOpen },
    { key: 'certifications', label: 'Certifications', icon: Award }
  ];

  const recommendations = [
    {
      skill: 'Machine Learning',
      action: 'Complete Andrew Ng\'s ML Course',
      impact: '+2.0 skill points',
      timeframe: '6 weeks',
      priority: 'High'
    },
    {
      skill: 'AWS',
      action: 'Get AWS Solutions Architect Cert',
      impact: '+2.5 skill points',
      timeframe: '4 weeks',
      priority: 'High'
    },
    {
      skill: 'TensorFlow',
      action: 'Build 3 deep learning projects',
      impact: '+1.8 skill points',
      timeframe: '8 weeks',
      priority: 'Medium'
    }
  ];

  const skillTrends = [
    { skill: 'AI/ML', growth: '+45%', timeframe: '6 months' },
    { skill: 'Cloud Computing', growth: '+32%', timeframe: '6 months' },
    { skill: 'DevOps', growth: '+28%', timeframe: '6 months' },
    { skill: 'Data Science', growth: '+25%', timeframe: '6 months' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing your skill profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Skill Analysis</h2>
            <p className="text-gray-600">Personalized insights based on market demand and career goals</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">87.3</div>
            <div className="text-sm text-gray-600">Skill Score</div>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
        <div className="flex space-x-1">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.key;
            return (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium text-sm">{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Skill Progress */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Skill Gap Analysis</h3>
            <p className="text-sm text-gray-600">Current vs Target proficiency levels</p>
          </div>
          <div className="p-6 space-y-6">
            {skillData.map((skill, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-gray-900">{skill.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      skill.gap <= 0.5 ? 'bg-green-100 text-green-800' :
                      skill.gap <= 1.5 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      Gap: {skill.gap.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="text-gray-600">
                      Current: <span className="font-medium text-gray-900">{skill.current}/10</span>
                    </div>
                    <div className="text-gray-600">
                      Target: <span className="font-medium text-blue-600">{skill.target}/10</span>
                    </div>
                    <div className={`font-medium ${skill.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {skill.trend}
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  {/* Current level bar */}
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gray-400 h-3 rounded-full"
                      style={{ width: `${(skill.current / 10) * 100}%` }}
                    ></div>
                  </div>
                  {/* Target level bar */}
                  <div className="absolute top-0 w-full bg-transparent rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full opacity-30"
                      style={{ width: `${(skill.target / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-600">Market Demand: {skill.marketDemand}%</div>
                  <div className="w-16 bg-gray-200 rounded-full h-1">
                    <div 
                      className="bg-purple-500 h-1 rounded-full"
                      style={{ width: `${skill.marketDemand}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations & Trends */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{rec.skill}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      rec.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{rec.action}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{rec.impact}</span>
                    <span>{rec.timeframe}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Trends */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <h3 className="text-lg font-semibold text-gray-900">Market Trends</h3>
              </div>
            </div>
            <div className="p-6 space-y-3">
              {skillTrends.map((trend, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{trend.skill}</div>
                    <div className="text-xs text-gray-600">{trend.timeframe}</div>
                  </div>
                  <div className="text-lg font-bold text-green-600">{trend.growth}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Radar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Distribution</h3>
            <div className="relative w-32 h-32 mx-auto">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon
                  points="50,10 80,30 80,70 50,90 20,70 20,30"
                  fill="rgba(59, 130, 246, 0.1)"
                  stroke="#3B82F6"
                  strokeWidth="2"
                />
                <polygon
                  points="50,20 70,35 70,65 50,80 30,65 30,35"
                  fill="rgba(16, 185, 129, 0.2)"
                  stroke="#10B981"
                  strokeWidth="2"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">8.2</div>
                  <div className="text-xs text-gray-600">Overall</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
          Start Learning Path
        </button>
        <button className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
          Export Analysis
        </button>
      </div>
    </div>
  );
};

export default SkillAnalysis;
