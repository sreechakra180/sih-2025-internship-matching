import React, { useState, useEffect } from 'react';
import { Brain, Star, Target, TrendingUp, Eye, ChevronRight, Users, Building2, MapPin } from 'lucide-react';

interface Match {
  id: number;
  company: string;
  position: string;
  location: string;
  matchScore: number;
  fairnessScore: number;
  skills: string[];
  requirements: string[];
  explainability: {
    reasons: string[];
    parameters: { name: string; contribution: number; }[];
  };
  diversity: {
    teamSize: number;
    diversityScore: number;
  };
}

const MatchExplorer: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: 'all',
    matchThreshold: 80,
    skillMatch: 'all'
  });

  useEffect(() => {
    // Simulate AI matching process
    setTimeout(() => {
      const mockMatches: Match[] = [
        {
          id: 1,
          company: 'Google',
          position: 'Machine Learning Engineer Intern',
          location: 'Mountain View, CA',
          matchScore: 96,
          fairnessScore: 98,
          skills: ['Python', 'TensorFlow', 'Computer Vision', 'Statistics'],
          requirements: ['ML Experience', 'Python Proficiency', 'Academic Excellence'],
          explainability: {
            reasons: [
              'Strong Python proficiency (9/10) matches technical requirements perfectly',
              'Machine Learning coursework (A grade) aligns with intern role expectations',
              'GitHub activity shows consistent ML project contributions',
              'Academic trajectory indicates strong problem-solving capabilities'
            ],
            parameters: [
              { name: 'Technical Skills', contribution: 35 },
              { name: 'Academic Performance', contribution: 25 },
              { name: 'Project Experience', contribution: 20 },
              { name: 'Learning Velocity', contribution: 12 },
              { name: 'Cultural Fit', contribution: 8 }
            ]
          },
          diversity: {
            teamSize: 12,
            diversityScore: 94
          }
        },
        {
          id: 2,
          company: 'Microsoft',
          position: 'Cloud Developer Intern',
          location: 'Seattle, WA',
          matchScore: 94,
          fairnessScore: 97,
          skills: ['Azure', 'React', 'Node.js', 'TypeScript'],
          requirements: ['Web Development', 'Cloud Platforms', 'Teamwork'],
          explainability: {
            reasons: [
              'React and JavaScript skills (8/10) exceed minimum requirements',
              'Database systems knowledge complements cloud development perfectly',
              'High consistency score (89%) indicates reliable delivery capabilities',
              'Collaboration signals from team projects show strong teamwork'
            ],
            parameters: [
              { name: 'Web Development Skills', contribution: 40 },
              { name: 'Cloud Knowledge', contribution: 22 },
              { name: 'Reliability Metrics', contribution: 18 },
              { name: 'Team Collaboration', contribution: 15 },
              { name: 'Communication Skills', contribution: 5 }
            ]
          },
          diversity: {
            teamSize: 8,
            diversityScore: 91
          }
        },
        {
          id: 3,
          company: 'Meta',
          position: 'Data Science Intern',
          location: 'Menlo Park, CA',
          matchScore: 92,
          fairnessScore: 96,
          skills: ['Python', 'SQL', 'Statistics', 'Data Visualization'],
          requirements: ['Statistical Analysis', 'Python/R', 'Data Modeling'],
          explainability: {
            reasons: [
              'Statistical coursework and high GPA demonstrate analytical thinking',
              'SQL proficiency (8/10) meets data manipulation requirements',
              'Python experience with data libraries shows practical application',
              'High openness score (8.2/10) indicates curiosity and innovation'
            ],
            parameters: [
              { name: 'Statistical Knowledge', contribution: 32 },
              { name: 'Programming Skills', contribution: 28 },
              { name: 'Data Analysis Experience', contribution: 23 },
              { name: 'Curiosity & Innovation', contribution: 12 },
              { name: 'Problem Solving', contribution: 5 }
            ]
          },
          diversity: {
            teamSize: 15,
            diversityScore: 89
          }
        }
      ];
      setMatches(mockMatches);
      setLoading(false);
    }, 2000);
  }, []);

  const handleViewDetails = (match: Match) => {
    setSelectedMatch(match);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-100 text-blue-800 rounded-full mb-4">
            <Brain className="h-5 w-5 animate-pulse" />
            <span>AI is analyzing your profile...</span>
          </div>
          <p className="text-gray-600">Processing 10,000+ parameters for optimal matches</p>
          <div className="mt-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedMatch) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => setSelectedMatch(null)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Matches
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Match Analysis</h2>
        </div>

        {/* Match Overview */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{selectedMatch.position}</h3>
              <p className="text-lg text-blue-600 font-medium">{selectedMatch.company}</p>
              <p className="text-gray-600 flex items-center mt-1">
                <MapPin className="h-4 w-4 mr-1" />
                {selectedMatch.location}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-emerald-600 mb-1">{selectedMatch.matchScore}%</div>
              <div className="text-sm text-gray-600">AI Match Score</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 bg-emerald-50 rounded-xl">
              <div className="text-2xl font-bold text-emerald-600">{selectedMatch.matchScore}%</div>
              <div className="text-sm text-gray-600">Match Quality</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{selectedMatch.fairnessScore}%</div>
              <div className="text-sm text-gray-600">Fairness Score</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-2xl font-bold text-purple-600">{selectedMatch.diversity.diversityScore}%</div>
              <div className="text-sm text-gray-600">Team Diversity</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {selectedMatch.skills.map((skill, index) => (
              <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* AI Explainability */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Brain className="h-5 w-5 mr-2 text-blue-600" />
            Why This Match?
          </h4>
          <div className="space-y-3 mb-6">
            {selectedMatch.explainability.reasons.map((reason, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  {index + 1}
                </div>
                <p className="text-gray-700">{reason}</p>
              </div>
            ))}
          </div>

          <h5 className="font-medium text-gray-900 mb-3">Parameter Contributions</h5>
          <div className="space-y-3">
            {selectedMatch.explainability.parameters.map((param, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{param.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${param.contribution}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-10">{param.contribution}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Diversity Info */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Users className="h-5 w-5 mr-2 text-purple-600" />
            Team Diversity Impact
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600 mb-3">Your addition would contribute to:</p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Improved gender balance (+5%)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Enhanced skill diversity (+12%)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Academic background variety (+8%)</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-2">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                  <circle 
                    cx="48" 
                    cy="48" 
                    r="40" 
                    stroke="#8b5cf6" 
                    strokeWidth="8" 
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(selectedMatch.diversity.diversityScore / 100) * 251.2} 251.2`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-900">{selectedMatch.diversity.diversityScore}%</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">Team of {selectedMatch.diversity.teamSize} members</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
            Apply Now
          </button>
          <button className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
            Save Match
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI-Powered Matches</h2>
          <p className="text-gray-600">Discovered {matches.length} high-quality matches using fairness-first AI</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Brain className="h-4 w-4" />
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Matches List */}
      <div className="space-y-4">
        {matches.map((match) => (
          <div key={match.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{match.position}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    match.matchScore >= 95 ? 'bg-green-100 text-green-800' :
                    match.matchScore >= 90 ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {match.matchScore >= 95 ? 'Excellent Match' :
                     match.matchScore >= 90 ? 'Great Match' : 'Good Match'}
                  </span>
                </div>
                <p className="text-lg text-blue-600 font-medium mb-1">{match.company}</p>
                <p className="text-gray-600 flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {match.location}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-emerald-600 mb-1">{match.matchScore}%</div>
                <div className="text-sm text-gray-600">AI Match</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-700">Match: {match.matchScore}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-yellow-600" />
                <span className="text-sm text-gray-700">Fairness: {match.fairnessScore}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-purple-600" />
                <span className="text-sm text-gray-700">Diversity: {match.diversity.diversityScore}%</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {match.skills.slice(0, 4).map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-md">
                  {skill}
                </span>
              ))}
              {match.skills.length > 4 && (
                <span className="px-3 py-1 bg-gray-100 text-gray-500 text-sm font-medium rounded-md">
                  +{match.skills.length - 4} more
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button 
                onClick={() => handleViewDetails(match)}
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium"
              >
                <Eye className="h-4 w-4" />
                <span>View Analysis</span>
                <ChevronRight className="h-4 w-4" />
              </button>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
                  Apply
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200">
                  Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchExplorer;
