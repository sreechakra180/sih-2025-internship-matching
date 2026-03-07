import React, { useState } from 'react';
import { Shield, AlertTriangle, TrendingUp, Users, Brain, Activity, BarChart3, Eye } from 'lucide-react';
import FairnessDashboard from './admin/FairnessDashboard';
import BiasMonitoring from './admin/BiasMonitoring';
import SystemAnalytics from './admin/SystemAnalytics';
import AlgorithmTuning from './admin/AlgorithmTuning';

interface User {
  id: string;
  email: string;
  role: string;
  name: string;
}

interface AdminDashboardProps {
  user: User;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { key: 'overview', label: 'Overview', icon: BarChart3 },
    { key: 'fairness', label: 'Fairness', icon: Shield },
    { key: 'bias', label: 'Bias Monitor', icon: AlertTriangle },
    { key: 'analytics', label: 'Analytics', icon: TrendingUp },
    { key: 'tuning', label: 'AI Tuning', icon: Brain }
  ];

  const systemStats = [
    { label: 'Fairness Score', value: 96.7, suffix: '%', color: 'from-green-500 to-green-600', status: 'excellent' },
    { label: 'Bias Detection', value: 3, suffix: ' incidents', color: 'from-yellow-500 to-yellow-600', status: 'warning' },
    { label: 'Active Users', value: 2849, color: 'from-blue-500 to-blue-600', status: 'good' },
    { label: 'Match Quality', value: 94.2, suffix: '%', color: 'from-purple-500 to-purple-600', status: 'excellent' }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'bias',
      severity: 'medium',
      message: 'Gender bias detected in Tech Corp matching (2.3% deviation)',
      timestamp: '2 hours ago',
      status: 'investigating'
    },
    {
      id: 2,
      type: 'fairness',
      severity: 'low',
      message: 'Demographic parity below threshold for Data Science roles',
      timestamp: '4 hours ago',
      status: 'resolved'
    },
    {
      id: 3,
      type: 'performance',
      severity: 'high',
      message: 'Algorithm performance degraded by 5% - retraining recommended',
      timestamp: '1 day ago',
      status: 'action_required'
    }
  ];

  const demographicData = [
    { category: 'Gender', balanced: 94, trend: '+2.3%' },
    { category: 'Ethnicity', balanced: 89, trend: '+4.1%' },
    { category: 'Age', balanced: 97, trend: '+0.8%' },
    { category: 'Geography', balanced: 92, trend: '+3.2%' }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* System Health Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {systemStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}{stat.suffix || ''}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <Activity className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
              stat.status === 'excellent' ? 'bg-green-100 text-green-800' :
              stat.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {stat.status.charAt(0).toUpperCase() + stat.status.slice(1)}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">System Alerts</h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {recentAlerts.map((alert) => (
            <div key={alert.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
              <div className={`p-2 rounded-lg ${
                alert.severity === 'high' ? 'bg-red-100 text-red-600' :
                alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                'bg-blue-100 text-blue-600'
              }`}>
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-gray-900">{alert.message}</p>
                  <span className="text-xs text-gray-500">{alert.timestamp}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                    alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {alert.severity} priority
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    alert.status === 'resolved' ? 'bg-green-100 text-green-800' :
                    alert.status === 'action_required' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {alert.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Demographic Balance Overview */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Demographic Balance</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {demographicData.map((demo, index) => (
              <div key={index} className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                    <circle 
                      cx="48" 
                      cy="48" 
                      r="40" 
                      stroke="#10b981" 
                      strokeWidth="8" 
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(demo.balanced / 100) * 251.2} 251.2`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-gray-900">{demo.balanced}%</span>
                  </div>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{demo.category}</h3>
                <p className="text-sm text-green-600 font-medium">{demo.trend}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Real-time System Status */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-green-500 rounded-xl">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">System Status: Optimal</h3>
            <p className="text-gray-600 mb-4">All AI fairness systems are operating within acceptable parameters:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Bias detection: Active</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Fairness metrics: Normal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Algorithm performance: Excellent</span>
              </div>
            </div>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">System Administration</h1>
          <p className="text-gray-600">Monitor AI fairness, detect bias, and optimize system performance</p>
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
          {activeTab === 'fairness' && <FairnessDashboard />}
          {activeTab === 'bias' && <BiasMonitoring />}
          {activeTab === 'analytics' && <SystemAnalytics />}
          {activeTab === 'tuning' && <AlgorithmTuning />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
