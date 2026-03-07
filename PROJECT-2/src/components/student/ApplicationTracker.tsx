import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, AlertCircle, Eye, MessageSquare, Calendar, Building2 } from 'lucide-react';

interface Application {
  id: number;
  company: string;
  position: string;
  appliedDate: string;
  status: 'pending' | 'reviewing' | 'interview' | 'accepted' | 'rejected';
  matchScore: number;
  fairnessScore: number;
  nextStep?: string;
  feedback?: string;
}

const ApplicationTracker: React.FC = () => {
  const [applications] = useState<Application[]>([
    {
      id: 1,
      company: 'Google',
      position: 'ML Engineer Intern',
      appliedDate: '2025-01-15',
      status: 'interview',
      matchScore: 96,
      fairnessScore: 98,
      nextStep: 'Technical Interview - Jan 25, 2025',
      feedback: 'Strong technical profile, proceed to final round'
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Cloud Developer Intern',
      appliedDate: '2025-01-12',
      status: 'reviewing',
      matchScore: 94,
      fairnessScore: 97,
      nextStep: 'Application under review'
    },
    {
      id: 3,
      company: 'Meta',
      position: 'Data Science Intern',
      appliedDate: '2025-01-10',
      status: 'accepted',
      matchScore: 92,
      fairnessScore: 96,
      feedback: 'Congratulations! Offer details sent via email'
    },
    {
      id: 4,
      company: 'Amazon',
      position: 'Software Engineer Intern',
      appliedDate: '2025-01-08',
      status: 'rejected',
      matchScore: 88,
      fairnessScore: 94,
      feedback: 'Strong candidate, consider reapplying for future opportunities'
    },
    {
      id: 5,
      company: 'Apple',
      position: 'iOS Developer Intern',
      appliedDate: '2025-01-05',
      status: 'pending',
      matchScore: 85,
      fairnessScore: 95
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'reviewing':
        return <Eye className="h-5 w-5 text-blue-600" />;
      case 'interview':
        return <MessageSquare className="h-5 w-5 text-purple-600" />;
      case 'accepted':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewing':
        return 'bg-blue-100 text-blue-800';
      case 'interview':
        return 'bg-purple-100 text-purple-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const statusCounts = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    reviewing: applications.filter(app => app.status === 'reviewing').length,
    interview: applications.filter(app => app.status === 'interview').length,
    accepted: applications.filter(app => app.status === 'accepted').length,
    rejected: applications.filter(app => app.status === 'rejected').length
  };

  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-gray-900">{statusCounts.total}</div>
          <div className="text-sm text-gray-600">Total Applications</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-yellow-600">{statusCounts.pending}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-blue-600">{statusCounts.reviewing}</div>
          <div className="text-sm text-gray-600">Under Review</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-purple-600">{statusCounts.interview}</div>
          <div className="text-sm text-gray-600">Interview</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-green-600">{statusCounts.accepted}</div>
          <div className="text-sm text-gray-600">Accepted</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-red-600">{statusCounts.rejected}</div>
          <div className="text-sm text-gray-600">Rejected</div>
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Your Applications</h2>
          <p className="text-gray-600">Track your internship application progress</p>
        </div>
        
        <div className="divide-y divide-gray-100">
          {applications.map((application) => (
            <div key={application.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Building2 className="h-5 w-5 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900">{application.position}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-blue-600 font-medium mb-1">{application.company}</p>
                  <p className="text-sm text-gray-600 flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Applied: {new Date(application.appliedDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-1">
                    {getStatusIcon(application.status)}
                    <span className="text-sm font-medium text-gray-700">
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">ID: {application.id.toString().padStart(4, '0')}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">AI Match Score</span>
                  <span className="font-semibold text-blue-600">{application.matchScore}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Fairness Score</span>
                  <span className="font-semibold text-green-600">{application.fairnessScore}%</span>
                </div>
              </div>

              {application.nextStep && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Next Step</h4>
                  <p className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">{application.nextStep}</p>
                </div>
              )}

              {application.feedback && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">
                    {application.status === 'accepted' ? 'Congratulations!' : 
                     application.status === 'rejected' ? 'Feedback' : 'Update'}
                  </h4>
                  <p className={`text-sm p-3 rounded-lg ${
                    application.status === 'accepted' ? 'text-green-700 bg-green-50' :
                    application.status === 'rejected' ? 'text-red-700 bg-red-50' :
                    'text-gray-700 bg-gray-50'
                  }`}>
                    {application.feedback}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                    View Details
                  </button>
                  <button className="text-xs text-gray-600 hover:text-gray-700 font-medium">
                    Download Application
                  </button>
                </div>
                {application.status === 'interview' && (
                  <button className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors duration-200">
                    Prepare for Interview
                  </button>
                )}
                {application.status === 'accepted' && (
                  <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
                    Accept Offer
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-purple-500 rounded-xl">
            <AlertCircle className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Application Insights</h3>
            <p className="text-gray-600 mb-4">Based on your application patterns and outcomes:</p>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Your acceptance rate (20%) is above average for similar profiles</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Companies with 95%+ fairness scores show 40% higher acceptance rates</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Recommended: Apply to 3 more positions with 90%+ match scores</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationTracker;
