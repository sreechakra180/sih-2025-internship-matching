import React, { useState } from 'react';
import { BarChart3, Users, TrendingUp, Target, AlertCircle, CheckCircle, Eye } from 'lucide-react';

const DiversityMetrics: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState('gender');

  const diversityData = {
    gender: {
      current: { male: 45, female: 55 },
      target: { male: 50, female: 50 },
      trend: '+8% female representation',
      score: 92
    },
    ethnicity: {
      current: {
        'Asian': 35,
        'Caucasian': 30,
        'African American': 20,
        'Hispanic': 10,
        'Other': 5
      },
      target: {
        'Asian': 25,
        'Caucasian': 30,
        'African American': 25,
        'Hispanic': 15,
        'Other': 5
      },
      trend: '+12% underrepresented minorities',
      score: 85
    },
    age: {
      current: { '20-25': 60, '26-30': 30, '31+': 10 },
      target: { '20-25': 50, '26-30': 35, '31+': 15 },
      trend: 'More balanced age distribution',
      score: 88
    },
    education: {
      current: {
        'Tier 1': 70,
        'Tier 2': 20,
        'Tier 3': 10
      },
      target: {
        'Tier 1': 60,
        'Tier 2': 30,
        'Tier 3': 10
      },
      trend: '+10% from diverse institutions',
      score: 78
    }
  };

  const impactAnalysis = {
    hiringImpact: {
      beforeAI: { diversity: 72, bias: 28 },
      afterAI: { diversity: 94, bias: 6 },
      improvement: 22
    },
    teamPerformance: {
      diverse: 94,
      homogeneous: 78,
      improvement: 16
    },
    retention: {
      diverse: 92,
      homogeneous: 84,
      improvement: 8
    }
  };

  const biasIndicators = [
    {
      category: 'Gender Bias',
      status: 'low',
      value: '2.3%',
      threshold: '5%',
      description: 'Within acceptable limits'
    },
    {
      category: 'Racial Bias',
      status: 'medium',
      value: '4.7%',
      threshold: '5%',
      description: 'Approaching threshold - monitor closely'
    },
    {
      category: 'Age Bias',
      status: 'low',
      value: '1.8%',
      threshold: '5%',
      description: 'Excellent bias control'
    },
    {
      category: 'Educational Bias',
      status: 'high',
      value: '7.2%',
      threshold: '5%',
      description: 'Action required - bias mitigation needed'
    }
  ];

  const recommendations = [
    {
      priority: 'High',
      category: 'Educational Diversity',
      action: 'Adjust algorithm weights to reduce preference for Tier 1 institutions',
      impact: 'Expected 15% improvement in educational diversity',
      timeframe: '2 weeks'
    },
    {
      priority: 'Medium',
      category: 'Age Diversity',
      action: 'Broaden recruitment channels to include mid-career professionals',
      impact: 'Projected 8% increase in 26+ age group',
      timeframe: '4 weeks'
    },
    {
      priority: 'Low',
      category: 'Geographic Diversity',
      action: 'Expand outreach to universities in underrepresented regions',
      impact: 'Enhanced regional representation',
      timeframe: '6 weeks'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'high':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'low':
        return <CheckCircle className="h-4 w-4" />;
      case 'medium':
        return <AlertCircle className="h-4 w-4" />;
      case 'high':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Eye className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Diversity Impact Dashboard</h2>
            <p className="text-gray-600">Real-time bias monitoring and diversity optimization</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">94%</div>
            <div className="text-sm text-gray-600">Overall Diversity Score</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Diversity Metrics */}
        <div className="xl:col-span-2 space-y-6">
          {/* Metric Selector */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Diversity Breakdown</h3>
              <select 
                value={selectedMetric} 
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="gender">Gender</option>
                <option value="ethnicity">Ethnicity</option>
                <option value="age">Age</option>
                <option value="education">Education</option>
              </select>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Diversity Score</span>
                <span className="text-sm font-medium text-green-600">
                  {diversityData[selectedMetric as keyof typeof diversityData].score}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-green-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${diversityData[selectedMetric as keyof typeof diversityData].score}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {diversityData[selectedMetric as keyof typeof diversityData].trend}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Current Distribution</h4>
                <div className="space-y-2">
                  {Object.entries(diversityData[selectedMetric as keyof typeof diversityData].current).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{key}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${value}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-8">{value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Target Distribution</h4>
                <div className="space-y-2">
                  {Object.entries(diversityData[selectedMetric as keyof typeof diversityData].target).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{key}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${value}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-8">{value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Impact Analysis */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Impact on Diversity</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600 mb-1">+{impactAnalysis.hiringImpact.improvement}%</div>
                <div className="text-sm text-gray-600">Diversity Improvement</div>
                <div className="text-xs text-gray-500 mt-1">
                  From {impactAnalysis.hiringImpact.beforeAI.diversity}% to {impactAnalysis.hiringImpact.afterAI.diversity}%
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600 mb-1">+{impactAnalysis.teamPerformance.improvement}%</div>
                <div className="text-sm text-gray-600">Team Performance</div>
                <div className="text-xs text-gray-500 mt-1">
                  Diverse teams vs homogeneous
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-2xl font-bold text-purple-600 mb-1">+{impactAnalysis.retention.improvement}%</div>
                <div className="text-sm text-gray-600">Retention Rate</div>
                <div className="text-xs text-gray-500 mt-1">
                  Improved employee satisfaction
                </div>
              </div>
            </div>
          </div>

          {/* Bias Indicators */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bias Detection Results</h3>
            <div className="space-y-4">
              {biasIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getStatusColor(indicator.status)}`}>
                      {getStatusIcon(indicator.status)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{indicator.category}</div>
                      <div className="text-sm text-gray-600">{indicator.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      indicator.status === 'low' ? 'text-green-600' :
                      indicator.status === 'medium' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {indicator.value}
                    </div>
                    <div className="text-xs text-gray-500">Threshold: {indicator.threshold}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Target className="h-5 w-5 mr-2 text-blue-600" />
              AI Recommendations
            </h3>
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{rec.category}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                      rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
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

          {/* Real-time Monitoring */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Live Monitoring
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Algorithm Status</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-600">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Last Bias Check</span>
                <span className="text-sm font-medium text-gray-900">2 minutes ago</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Next Model Update</span>
                <span className="text-sm font-medium text-gray-900">In 3 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Fairness Compliance</span>
                <span className="text-sm font-medium text-green-600">98.2%</span>
              </div>
            </div>
          </div>

          {/* Diversity Score Trend */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Diversity Trend</h3>
            <div className="relative h-32">
              <div className="absolute inset-0 flex items-end space-x-2">
                {[78, 82, 85, 89, 92, 94].map((value, index) => (
                  <div key={index} className="flex-1">
                    <div 
                      className="bg-gradient-to-t from-green-500 to-green-300 rounded-t"
                      style={{ height: `${(value / 100) * 100}%` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiversityMetrics;
