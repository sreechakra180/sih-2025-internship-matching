import React, { useState } from 'react';
import { Users, Brain, Star, TrendingUp, Filter, Search, Eye, UserCheck } from 'lucide-react';

interface Candidate {
  id: number;
  name: string;
  email: string;
  matchScore: number;
  fairnessScore: number;
  skills: string[];
  experience: string;
  education: string;
  diversity: {
    gender: string;
    ethnicity: string;
    age: number;
  };
  parameters: {
    technical: number;
    behavioral: number;
    academic: number;
    cultural: number;
  };
}

const CandidateAnalytics: React.FC = () => {
  const [candidates] = useState<Candidate[]>([
    {
      id: 1,
      name: 'Sarah Chen',
      email: 'sarah.chen@university.edu',
      matchScore: 96,
      fairnessScore: 98,
      skills: ['Python', 'TensorFlow', 'Computer Vision', 'Statistics'],
      experience: '2 years',
      education: 'MS Computer Science - Stanford',
      diversity: { gender: 'Female', ethnicity: 'Asian', age: 23 },
      parameters: { technical: 94, behavioral: 88, academic: 96, cultural: 91 }
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      email: 'marcus.j@techuni.edu',
      matchScore: 94,
      fairnessScore: 97,
      skills: ['React', 'Node.js', 'AWS', 'TypeScript'],
      experience: '1.5 years',
      education: 'BS Software Engineering - MIT',
      diversity: { gender: 'Male', ethnicity: 'African American', age: 22 },
      parameters: { technical: 92, behavioral: 95, academic: 89, cultural: 94 }
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      email: 'elena.r@stateuniv.edu',
      matchScore: 92,
      fairnessScore: 96,
      skills: ['Data Science', 'Python', 'SQL', 'Machine Learning'],
      experience: '1 year',
      education: 'BS Data Science - UC Berkeley',
      diversity: { gender: 'Female', ethnicity: 'Hispanic', age: 21 },
      parameters: { technical: 90, behavioral: 87, academic: 93, cultural: 89 }
    }
  ]);

  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [sortBy, setSortBy] = useState('matchScore');
  const [filterBy, setFilterBy] = useState('all');

  const diversityStats = {
    gender: { male: 33, female: 67 },
    ethnicity: { 
      'Asian': 40,
      'African American': 25,
      'Hispanic': 20,
      'Caucasian': 15
    },
    ageRange: { '20-22': 45, '23-25': 35, '26+': 20 }
  };

  const handleViewCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
  };

  if (selectedCandidate) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => setSelectedCandidate(null)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Candidates
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Candidate Profile</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {selectedCandidate.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{selectedCandidate.name}</h3>
                <p className="text-gray-600">{selectedCandidate.email}</p>
                <p className="text-gray-600">{selectedCandidate.education}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-emerald-600 mb-1">{selectedCandidate.matchScore}%</div>
              <div className="text-sm text-gray-600">AI Match Score</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{selectedCandidate.parameters.technical}%</div>
              <div className="text-sm text-gray-600">Technical</div>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-xl">
              <div className="text-2xl font-bold text-emerald-600">{selectedCandidate.parameters.behavioral}%</div>
              <div className="text-sm text-gray-600">Behavioral</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-2xl font-bold text-purple-600">{selectedCandidate.parameters.academic}%</div>
              <div className="text-sm text-gray-600">Academic</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <div className="text-2xl font-bold text-orange-600">{selectedCandidate.parameters.cultural}%</div>
              <div className="text-sm text-gray-600">Cultural Fit</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Skills & Experience</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Technical Skills</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedCandidate.skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Experience</label>
                  <p className="text-gray-900 font-medium">{selectedCandidate.experience}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Diversity Profile</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Gender</span>
                  <span className="font-medium text-gray-900">{selectedCandidate.diversity.gender}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Ethnicity</span>
                  <span className="font-medium text-gray-900">{selectedCandidate.diversity.ethnicity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Age</span>
                  <span className="font-medium text-gray-900">{selectedCandidate.diversity.age}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Fairness Score</span>
                  <span className="font-semibold text-green-600">{selectedCandidate.fairnessScore}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
            Schedule Interview
          </button>
          <button className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
            Add to Shortlist
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Candidate Analytics</h2>
          <p className="text-gray-600">AI-powered candidate analysis with fairness insights</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={filterBy} 
              onChange={(e) => setFilterBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="all">All Candidates</option>
              <option value="high">High Match (90%+)</option>
              <option value="diverse">Diversity Focus</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-gray-400" />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="matchScore">Match Score</option>
              <option value="fairnessScore">Fairness Score</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Diversity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Gender Distribution</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Female</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-pink-500 h-2 rounded-full" style={{ width: `${diversityStats.gender.female}%` }}></div>
                </div>
                <span className="text-sm font-medium text-gray-900">{diversityStats.gender.female}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Male</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${diversityStats.gender.male}%` }}></div>
                </div>
                <span className="text-sm font-medium text-gray-900">{diversityStats.gender.male}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Ethnicity Breakdown</h3>
          <div className="space-y-2">
            {Object.entries(diversityStats.ethnicity).map(([ethnicity, percentage]) => (
              <div key={ethnicity} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{ethnicity}</span>
                <span className="text-sm font-medium text-gray-900">{percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Age Distribution</h3>
          <div className="space-y-3">
            {Object.entries(diversityStats.ageRange).map(([range, percentage]) => (
              <div key={range} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{range}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Candidates List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Top Candidates</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Users className="h-4 w-4" />
              <span>{candidates.length} candidates analyzed</span>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{candidate.name}</h4>
                    <p className="text-gray-600 text-sm">{candidate.education}</p>
                    <p className="text-gray-500 text-sm">{candidate.experience} experience</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">{candidate.matchScore}%</div>
                  <div className="text-xs text-gray-600">AI Match</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-2 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{candidate.parameters.technical}</div>
                  <div className="text-xs text-gray-600">Technical</div>
                </div>
                <div className="text-center p-2 bg-emerald-50 rounded-lg">
                  <div className="text-lg font-bold text-emerald-600">{candidate.parameters.behavioral}</div>
                  <div className="text-xs text-gray-600">Behavioral</div>
                </div>
                <div className="text-center p-2 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">{candidate.parameters.academic}</div>
                  <div className="text-xs text-gray-600">Academic</div>
                </div>
                <div className="text-center p-2 bg-orange-50 rounded-lg">
                  <div className="text-lg font-bold text-orange-600">{candidate.fairnessScore}</div>
                  <div className="text-xs text-gray-600">Fairness</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {candidate.skills.slice(0, 4).map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-md">
                    {skill}
                  </span>
                ))}
                {candidate.skills.length > 4 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-md">
                    +{candidate.skills.length - 4} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-gray-600">
                  <span>Gender: {candidate.diversity.gender}</span>
                  <span>Ethnicity: {candidate.diversity.ethnicity}</span>
                  <span>Age: {candidate.diversity.age}</span>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewCandidate(candidate)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Profile</span>
                  </button>
                  <button className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-200 flex items-center space-x-1">
                    <UserCheck className="h-4 w-4" />
                    <span>Shortlist</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CandidateAnalytics;
