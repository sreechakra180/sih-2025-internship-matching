import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Zap, Clock, Target, Activity, Brain } from 'lucide-react';

const SystemAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('matches');

  const systemMetrics = {
    total_matches: 15642,
    active_users: 2849,
    success_rate: 89.4,
    avg_response_time: 245,
    algorithm_accuracy: 94.2,
    fairness_compliance: 96.7
  };

  const performanceTrends = {
    matches: [
      { period: 'Jan 08', value: 1247, quality: 89 },
      { period: 'Jan 09', value: 1356, quality: 91 },
      { period: 'Jan 10', value: 1489, quality: 92 },
      { period: 'Jan 11', value: 1678, quality: 94 },
      { period: 'Jan 12', value: 1823, quality: 95 },
      { period: 'Jan 13', value: 1967, quality: 94 },
      { period: 'Jan 14', value: 2084, quality: 96 }
    ],
    users: [
      { period: 'Jan 08', students: 1856, companies: 234 },
      { period: 'Jan 09', students: 1923, companies: 241 },
      { period: 'Jan 10', students: 2012, companies: 248 },
      { period: 'Jan 11', students: 2156, companies: 255 },
      { period: 'Jan 12', students: 2298, companies: 262 },
      { period: 'Jan 13', students: 2445, companies: 269 },
      { period: 'Jan 14', students: 2587, companies: 276 }
    ]
  };

  const algorithmPerformance = {
    hybrid: {
      accuracy: 96.2,
      speed: 245,
      usage: 68,
      fairness: 97.1,
      trend: '+2.3%'
    },
    llm_only: {
      accuracy: 91.8,
      speed: 1890,
      usage: 15,
      fairness: 94.5,
      trend: '+1.1%'
    },
    collaborative: {
      accuracy: 87.3,
      speed: 89,
      usage: 12,
      fairness: 89.2,
      trend: '-0.5%'
    },
    cosine: {
      accuracy: 84.1,
      speed: 34,
      usage: 5,
      fairness: 85.7,
      trend: '-1.2%'
    }
  };

  const userEngagement = {
    daily_active_users: 1247,
    session_duration: 18.5,
    feature_adoption: {
      profile_builder: 89,
      ai_matches: 94,
      skill_analysis: 67,
      application_tracker: 78,
      diversity_metrics: 45
    },
    user_satisfaction: 4.6
  };

  const systemHealth = {
    uptime: 99.97,
    api_success_rate: 99.2,
    avg_response_time: 245,
    error_rate: 0.08,
    memory_usage: 72,
    cpu_usage: 45,
    db_performance: 94
  };

  return (
    <div className="space-y-8">
      {/* Header Controls */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">System Analytics</h2>
            <p className="text-gray-600">Comprehensive platform performance and usage analytics</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <select 
              value={selectedMetric} 
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="matches">Matches</option>
              <option value="users">Users</option>
              <option value="performance">Performance</option>
              <option value="fairness">Fairness</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-6">
        {Object.entries(systemMetrics).map(([metric, value]) => (
          <div key={metric} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                {metric.includes('matches') && <Target className="h-5 w-5 text-blue-600" />}
                {metric.includes('users') && <Users className="h-5 w-5 text-blue-600" />}
                {metric.includes('rate') && <TrendingUp className="h-5 w-5 text-blue-600" />}
                {metric.includes('time') && <Clock className="h-5 w-5 text-blue-600" />}
                {metric.includes('accuracy') && <Zap className="h-5 w-5 text-blue-600" />}
                {metric.includes('fairness') && <BarChart3 className="h-5 w-5 text-blue-600" />}
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {metric.includes('time') ? `${value}ms` : 
               metric.includes('rate') || metric.includes('accuracy') || metric.includes('fairness') ? `${value}%` :
               typeof value === 'number' ? value.toLocaleString() : value}
            </div>
            <div className="text-sm text-gray-600 capitalize">{metric.replace('_', ' ')}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Performance Trends Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Performance Trends</h3>
            <span className="text-sm text-gray-600">Last 7 days</span>
          </div>
          
          <div className="mb-6">
            <div className="relative h-48">
              <div className="absolute inset-0 flex items-end space-x-2">
                {performanceTrends.matches.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="relative w-full bg-gray-200 rounded-t">
                      <div 
                        className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t transition-all duration-500"
                        style={{ height: `${(data.value / 2500) * 180}px` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-600 mt-2 transform -rotate-45 origin-left">
                      {data.period.split(' ')[1]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-blue-600">2,084</div>
              <div className="text-xs text-gray-600">Today's Matches</div>
            </div>
            <div>
              <div className="text-lg font-bold text-emerald-600">96%</div>
              <div className="text-xs text-gray-600">Avg Quality</div>
            </div>
            <div>
              <div className="text-lg font-bold text-purple-600">+23.1%</div>
              <div className="text-xs text-gray-600">Weekly Growth</div>
            </div>
          </div>
        </div>

        {/* Algorithm Performance */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Algorithm Performance Comparison</h3>
          <div className="space-y-6">
            {Object.entries(algorithmPerformance).map(([algo, stats]) => (
              <div key={algo} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900 capitalize">{algo.replace('_', ' ')}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{stats.usage}% usage</span>
                    <span className={`text-sm font-medium ${
                      stats.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stats.trend}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-600">Accuracy</span>
                      <span className="text-xs font-medium text-gray-900">{stats.accuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${stats.accuracy}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-600">Fairness</span>
                      <span className="text-xs font-medium text-gray-900">{stats.fairness}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${stats.fairness}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>Avg Speed: {stats.speed}ms</span>
                  <span className={`font-medium ${
                    stats.speed < 100 ? 'text-green-600' :
                    stats.speed < 500 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {stats.speed < 100 ? 'Excellent' :
                     stats.speed < 500 ? 'Good' : 'Needs Optimization'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* User Engagement */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">User Engagement</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{userEngagement.daily_active_users.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Daily Active Users</div>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-xl">
              <div className="text-2xl font-bold text-emerald-600">{userEngagement.session_duration}m</div>
              <div className="text-sm text-gray-600">Avg Session</div>
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Feature Adoption</h4>
            <div className="space-y-3">
              {Object.entries(userEngagement.feature_adoption).map(([feature, adoption]) => (
                <div key={feature}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-700 capitalize">{feature.replace('_', ' ')}</span>
                    <span className="text-sm font-medium text-gray-900">{adoption}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${adoption}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center p-4 bg-yellow-50 rounded-xl">
            <div className="text-2xl font-bold text-yellow-600">{userEngagement.user_satisfaction}/5</div>
            <div className="text-sm text-gray-600">User Satisfaction Score</div>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">System Health</h3>
          
          <div className="space-y-4">
            {Object.entries(systemHealth).map(([metric, value]) => (
              <div key={metric} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    (typeof value === 'number' && value >= 95) || metric === 'error_rate' && value < 1 ? 'bg-green-100' :
                    (typeof value === 'number' && value >= 90) || metric === 'error_rate' && value < 2 ? 'bg-yellow-100' :
                    'bg-red-100'
                  }`}>
                    <Activity className={`h-4 w-4 ${
                      (typeof value === 'number' && value >= 95) || metric === 'error_rate' && value < 1 ? 'text-green-600' :
                      (typeof value === 'number' && value >= 90) || metric === 'error_rate' && value < 2 ? 'text-yellow-600' :
                      'text-red-600'
                    }`} />
                  </div>
                  <span className="font-medium text-gray-900 capitalize">{metric.replace('_', ' ')}</span>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${
                    (typeof value === 'number' && value >= 95) || metric === 'error_rate' && value < 1 ? 'text-green-600' :
                    (typeof value === 'number' && value >= 90) || metric === 'error_rate' && value < 2 ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {metric.includes('time') ? `${value}ms` :
                     metric.includes('rate') || metric.includes('uptime') || metric.includes('usage') || metric.includes('performance') ? `${value}%` :
                     value}
                  </div>
                  <div className={`text-xs ${
                    (typeof value === 'number' && value >= 95) || metric === 'error_rate' && value < 1 ? 'text-green-600' :
                    (typeof value === 'number' && value >= 90) || metric === 'error_rate' && value < 2 ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {(typeof value === 'number' && value >= 95) || metric === 'error_rate' && value < 1 ? 'Excellent' :
                     (typeof value === 'number' && value >= 90) || metric === 'error_rate' && value < 2 ? 'Good' : 'Warning'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Real-time Activity Feed */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Real-time System Activity</h3>
        <div className="space-y-4 max-h-64 overflow-y-auto">
          {[
            { time: '14:32:15', event: 'New student registration', details: 'sarah.chen@university.edu' },
            { time: '14:31:42', event: 'AI match generated', details: 'Match score: 96% (Google - ML Engineer)' },
            { time: '14:31:18', event: 'Bias threshold exceeded', details: 'Educational bias: 5.2% (auto-correcting)' },
            { time: '14:30:55', event: 'Company project created', details: 'Microsoft - Cloud Developer Intern' },
            { time: '14:30:33', event: 'Algorithm performance update', details: 'Hybrid model accuracy: 96.2% (+0.3%)' },
            { time: '14:30:12', event: 'Fairness audit completed', details: 'Overall score: 96.7% (passing)' },
            { time: '14:29:48', event: 'User session started', details: 'Company dashboard access' },
            { time: '14:29:25', event: 'Database optimization', details: 'Query performance improved by 12%' }
          ].map((activity, index) => (
            <div key={index} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{activity.event}</span>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
                <p className="text-sm text-gray-600">{activity.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemAnalytics;
