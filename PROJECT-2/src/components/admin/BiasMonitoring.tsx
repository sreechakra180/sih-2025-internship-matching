import React, { useState } from 'react';
import { AlertTriangle, Eye, TrendingDown, TrendingUp, Activity, Settings, Filter } from 'lucide-react';

const BiasMonitoring: React.FC = () => {
  const [monitoringMode, setMonitoringMode] = useState('realtime');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const realtimeAlerts = [
    {
      id: 1,
      category: 'Gender',
      severity: 'Medium',
      message: 'Male candidates receiving 3.2% higher match scores in tech roles',
      confidence: 87,
      affected_samples: 156,
      detected_at: '2 minutes ago',
      trend: 'increasing',
      auto_correction: false
    },
    {
      id: 2,
      category: 'Education',
      severity: 'High',
      message: 'Elite institution bias detected - 8.1% preference over state schools',
      confidence: 94,
      affected_samples: 203,
      detected_at: '15 minutes ago',
      trend: 'stable',
      auto_correction: true
    },
    {
      id: 3,
      category: 'Geographic',
      severity: 'Low',
      message: 'Mild preference for urban candidates (2.1% deviation)',
      confidence: 73,
      affected_samples: 89,
      detected_at: '1 hour ago',
      trend: 'decreasing',
      auto_correction: false
    }
  ];

  const biasMetrics = {
    overall_bias_score: 3.4,
    demographic_parity: 0.023,
    equalized_odds: 0.018,
    calibration: 0.031,
    individual_fairness: 0.014
  };

  const categoryBreakdown = {
    gender: {
      current_bias: 2.3,
      threshold: 5.0,
      status: 'acceptable',
      trend: '+0.4%',
      samples_affected: 156,
      last_correction: '3 hours ago'
    },
    ethnicity: {
      current_bias: 4.1,
      threshold: 5.0,
      status: 'warning',
      trend: '+1.2%',
      samples_affected: 203,
      last_correction: '1 hour ago'
    },
    education: {
      current_bias: 7.2,
      threshold: 5.0,
      status: 'critical',
      trend: '+2.1%',
      samples_affected: 284,
      last_correction: '15 minutes ago'
    },
    age: {
      current_bias: 1.8,
      threshold: 5.0,
      status: 'excellent',
      trend: '-0.3%',
      samples_affected: 67,
      last_correction: '6 hours ago'
    },
    geography: {
      current_bias: 2.9,
      threshold: 5.0,
      status: 'acceptable',
      trend: '-0.1%',
      samples_affected: 124,
      last_correction: '2 hours ago'
    }
  };

  const mitigationStrategies = [
    {
      category: 'Education',
      strategy: 'Adversarial Debiasing',
      description: 'Apply neural network-based bias reduction during training',
      effectiveness: 85,
      computational_cost: 'Medium',
      implementation_time: '2 hours',
      status: 'active'
    },
    {
      category: 'Gender',
      strategy: 'Threshold Optimization',
      description: 'Adjust decision thresholds to achieve demographic parity',
      effectiveness: 92,
      computational_cost: 'Low',
      implementation_time: '30 minutes',
      status: 'recommended'
    },
    {
      category: 'Ethnicity',
      strategy: 'Data Reweighting',
      description: 'Oversample underrepresented groups in training data',
      effectiveness: 78,
      computational_cost: 'High',
      implementation_time: '4 hours',
      status: 'pending'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'acceptable': return 'text-blue-600 bg-blue-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'decreasing': return <TrendingDown className="h-4 w-4 text-green-500" />;
      default: return <Activity className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Control Panel */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Real-time Bias Monitoring</h2>
            <p className="text-gray-600">Continuous algorithmic fairness surveillance with automated detection</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={monitoringMode} 
              onChange={(e) => setMonitoringMode(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="realtime">Real-time</option>
              <option value="batch">Batch Analysis</option>
              <option value="historical">Historical</option>
            </select>
            <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Monitoring Active</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Object.entries(biasMetrics).map(([metric, value]) => (
            <div key={metric} className="text-center p-3 bg-white rounded-xl">
              <div className="text-lg font-bold text-gray-900">{(value * 100).toFixed(1)}%</div>
              <div className="text-xs text-gray-600 capitalize">{metric.replace('_', ' ')}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Real-time Alerts */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Live Bias Alerts</h3>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="all">All Categories</option>
                  <option value="gender">Gender</option>
                  <option value="ethnicity">Ethnicity</option>
                  <option value="education">Education</option>
                  <option value="age">Age</option>
                </select>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
            {realtimeAlerts.map((alert) => (
              <div key={alert.id} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className={`h-5 w-5 ${
                      alert.severity === 'High' ? 'text-red-600' :
                      alert.severity === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                    }`} />
                    <span className="font-medium text-gray-900">{alert.category}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getTrendIcon(alert.trend)}
                    <span className="text-xs text-gray-500">{alert.detected_at}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-700 mb-3">{alert.message}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{alert.confidence}%</div>
                    <div className="text-xs text-gray-600">Confidence</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{alert.affected_samples}</div>
                    <div className="text-xs text-gray-600">Affected</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {alert.auto_correction ? (
                      <span className="text-xs text-blue-600 font-medium">Auto-correction enabled</span>
                    ) : (
                      <span className="text-xs text-gray-600">Manual review required</span>
                    )}
                  </div>
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Bias by Category</h3>
            <p className="text-gray-600">Current bias levels across demographic categories</p>
          </div>
          <div className="p-6 space-y-4">
            {Object.entries(categoryBreakdown).map(([category, data]) => (
              <div key={category} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-gray-900 capitalize">{category}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(data.status)}`}>
                      {data.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{data.current_bias}%</div>
                    <div className="text-xs text-gray-500">Threshold: {data.threshold}%</div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Bias Level</span>
                    <span className={`text-sm font-medium ${
                      data.trend.startsWith('+') ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {data.trend}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        data.current_bias <= 2 ? 'bg-green-500' :
                        data.current_bias <= 5 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min((data.current_bias / data.threshold) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>{data.samples_affected} samples affected</span>
                  <span>Last correction: {data.last_correction}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mitigation Strategies */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Bias Mitigation Strategies</h3>
          <p className="text-gray-600">Automated and recommended approaches for bias correction</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mitigationStrategies.map((strategy, index) => (
              <div key={index} className={`border-2 rounded-xl p-6 ${
                strategy.status === 'active' ? 'border-green-200 bg-green-50' :
                strategy.status === 'recommended' ? 'border-blue-200 bg-blue-50' :
                'border-gray-200 bg-gray-50'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">{strategy.strategy}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    strategy.status === 'active' ? 'bg-green-100 text-green-800' :
                    strategy.status === 'recommended' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {strategy.status}
                  </span>
                </div>
                
                <p className="text-sm text-gray-700 mb-4">{strategy.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Target: {strategy.category}</span>
                    <span className="text-sm font-medium text-gray-900">{strategy.effectiveness}% effective</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Implementation</span>
                    <span className="text-sm font-medium text-gray-900">{strategy.implementation_time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Cost</span>
                    <span className={`text-sm font-medium ${
                      strategy.computational_cost === 'Low' ? 'text-green-600' :
                      strategy.computational_cost === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {strategy.computational_cost}
                    </span>
                  </div>
                </div>
                
                {strategy.status === 'active' ? (
                  <button className="w-full py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
                    Currently Running
                  </button>
                ) : strategy.status === 'recommended' ? (
                  <button className="w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Apply Strategy
                  </button>
                ) : (
                  <button className="w-full py-2 bg-gray-300 text-gray-600 font-medium rounded-lg cursor-not-allowed">
                    Pending Approval
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detection Timeline */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Bias Detection Timeline</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          <div className="space-y-6">
            {[
              { time: '14:30', event: 'Educational bias spike detected', severity: 'High', action: 'Auto-correction applied' },
              { time: '14:15', event: 'Gender bias threshold approached', severity: 'Medium', action: 'Monitoring increased' },
              { time: '13:45', event: 'Age bias corrected successfully', severity: 'Low', action: 'Normal operation resumed' },
              { time: '13:20', event: 'Geographic bias detected', severity: 'Low', action: 'Manual review initiated' }
            ].map((item, index) => (
              <div key={index} className="relative flex items-start space-x-4">
                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${
                  item.severity === 'High' ? 'bg-red-100 text-red-600' :
                  item.severity === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-900">{item.event}</p>
                    <span className="text-sm text-gray-500">{item.time}</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiasMonitoring;
