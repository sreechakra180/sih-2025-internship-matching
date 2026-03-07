import React, { useState } from 'react';
import { Shield, TrendingUp, AlertTriangle, CheckCircle, Eye, BarChart3, Target } from 'lucide-react';

const FairnessDashboard: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');

  const fairnessMetrics = {
    overall: 96.7,
    demographic_parity: 94.2,
    equal_opportunity: 97.1,
    equalized_odds: 95.8,
    individual_fairness: 98.3
  };

  const demographicBreakdown = {
    gender: {
      male: { representation: 48, success_rate: 89, bias_score: 2.1 },
      female: { representation: 52, success_rate: 91, bias_score: 1.8 },
      non_binary: { representation: 0.5, success_rate: 87, bias_score: 3.2 }
    },
    ethnicity: {
      asian: { representation: 35, success_rate: 93, bias_score: 1.2 },
      caucasian: { representation: 30, success_rate: 88, bias_score: 2.8 },
      african_american: { representation: 20, success_rate: 85, bias_score: 4.1 },
      hispanic: { representation: 12, success_rate: 87, bias_score: 3.5 },
      other: { representation: 3, success_rate: 89, bias_score: 2.9 }
    },
    education: {
      tier1: { representation: 45, success_rate: 94, bias_score: 1.5 },
      tier2: { representation: 35, success_rate: 87, bias_score: 3.2 },
      tier3: { representation: 20, success_rate: 82, bias_score: 5.1 }
    }
  };

  const biasIncidents = [
    {
      id: 1,
      type: 'Gender Bias',
      severity: 'Medium',
      description: 'Male candidates favored by 3.2% in engineering roles',
      detected: '2 hours ago',
      status: 'investigating',
      affected_matches: 23,
      correction_applied: false
    },
    {
      id: 2,
      type: 'Educational Bias',
      severity: 'High',
      description: 'Tier 1 institutions over-represented by 7.8%',
      detected: '6 hours ago',
      status: 'correcting',
      affected_matches: 67,
      correction_applied: true
    },
    {
      id: 3,
      type: 'Age Bias',
      severity: 'Low',
      description: 'Minor preference for younger candidates (1.9%)',
      detected: '1 day ago',
      status: 'resolved',
      affected_matches: 12,
      correction_applied: true
    }
  ];

  const correctionHistory = [
    {
      timestamp: '2025-01-15 14:30',
      type: 'Algorithm Adjustment',
      description: 'Reduced weight for educational institution tier',
      impact: 'Educational bias reduced by 4.2%',
      affected_parameters: 847
    },
    {
      timestamp: '2025-01-15 09:15',
      type: 'Threshold Optimization',
      description: 'Adjusted matching thresholds for gender balance',
      impact: 'Gender parity improved to 97.1%',
      affected_parameters: 1204
    },
    {
      timestamp: '2025-01-14 16:45',
      type: 'Data Reweighting',
      description: 'Applied undersampling to reduce ethnicity bias',
      impact: 'Ethnic representation balanced within 3% threshold',
      affected_parameters: 2156
    }
  ];

  const getFairnessColor = (score: number) => {
    if (score >= 95) return 'text-green-600 bg-green-100';
    if (score >= 90) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
        {Object.entries(fairnessMetrics).map(([metric, score]) => (
          <div key={metric} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="h-5 w-5 text-blue-600" />
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getFairnessColor(score)}`}>
                {score >= 95 ? 'Excellent' : score >= 90 ? 'Good' : 'Needs Attention'}
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{score}%</div>
            <div className="text-sm text-gray-600 capitalize">{metric.replace('_', ' ')}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Demographic Analysis */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Demographic Fairness Analysis</h3>
              <select 
                value={selectedTimeframe} 
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
              </select>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              {Object.entries(demographicBreakdown).map(([category, groups]) => (
                <div key={category}>
                  <h4 className="font-medium text-gray-900 mb-3 capitalize">{category}</h4>
                  <div className="space-y-3">
                    {Object.entries(groups).map(([group, data]) => (
                      <div key={group} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900 capitalize">{group.replace('_', ' ')}</span>
                            <span className="text-sm text-gray-600">{data.representation}% representation</span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-gray-600">Success: {data.success_rate}%</span>
                            <span className={`font-medium ${
                              data.bias_score <= 2 ? 'text-green-600' :
                              data.bias_score <= 4 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              Bias: {data.bias_score}%
                            </span>
                          </div>
                        </div>
                        <div className={`p-2 rounded-lg ${
                          data.bias_score <= 2 ? 'bg-green-100' :
                          data.bias_score <= 4 ? 'bg-yellow-100' : 'bg-red-100'
                        }`}>
                          {data.bias_score <= 2 ? 
                            <CheckCircle className="h-4 w-4 text-green-600" /> :
                            <AlertTriangle className={`h-4 w-4 ${data.bias_score <= 4 ? 'text-yellow-600' : 'text-red-600'}`} />
                          }
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bias Incidents */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Recent Bias Incidents</h3>
              <span className="text-sm text-gray-600">{biasIncidents.length} incidents this week</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {biasIncidents.map((incident) => (
              <div key={incident.id} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className={`h-5 w-5 ${
                      incident.severity === 'High' ? 'text-red-600' :
                      incident.severity === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                    }`} />
                    <h4 className="font-medium text-gray-900">{incident.type}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(incident.severity)}`}>
                      {incident.severity}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{incident.detected}</span>
                </div>
                
                <p className="text-sm text-gray-700 mb-3">{incident.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-gray-600">
                    <span>Affected: {incident.affected_matches} matches</span>
                    <span className={`font-medium ${
                      incident.status === 'resolved' ? 'text-green-600' :
                      incident.status === 'correcting' ? 'text-blue-600' : 'text-yellow-600'
                    }`}>
                      {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                    </span>
                  </div>
                  {incident.correction_applied && (
                    <span className="text-xs text-green-600 font-medium flex items-center space-x-1">
                      <CheckCircle className="h-3 w-3" />
                      <span>Corrected</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Correction History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Automated Correction History</h3>
          <p className="text-gray-600">System-applied bias corrections and their impact</p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {correctionHistory.map((correction, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-blue-50 rounded-xl">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Target className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{correction.type}</h4>
                    <span className="text-xs text-gray-500">{correction.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{correction.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-600">{correction.impact}</span>
                    <span className="text-xs text-gray-600">{correction.affected_parameters.toLocaleString()} parameters adjusted</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fairness Trends */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Fairness Score Trends</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {Object.entries(fairnessMetrics).map(([metric, score]) => (
            <div key={metric} className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-3">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="#e5e7eb" strokeWidth="6" fill="none" />
                  <circle 
                    cx="48" 
                    cy="48" 
                    r="40" 
                    stroke={score >= 95 ? "#10b981" : score >= 90 ? "#f59e0b" : "#ef4444"}
                    strokeWidth="6" 
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(score / 100) * 251.2} 251.2`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-900">{score}%</span>
                </div>
              </div>
              <h4 className="font-medium text-gray-900 capitalize text-sm">{metric.replace('_', ' ')}</h4>
              <div className={`inline-flex items-center space-x-1 mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                score >= 95 ? 'text-green-600 bg-green-100' :
                score >= 90 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'
              }`}>
                <TrendingUp className="h-3 w-3" />
                <span>+2.1%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FairnessDashboard;
