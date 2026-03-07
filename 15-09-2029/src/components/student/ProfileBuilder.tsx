import React, { useState, useEffect } from 'react';
import { User, BookOpen, Award, Code, Brain, TrendingUp, Github, Linkedin } from 'lucide-react';

const ProfileBuilder: React.FC = () => {
  const [profileData, setProfileData] = useState({
    academic: {
      gpa: 3.8,
      coursework: [],
      certifications: [],
      attendance: 95
    },
    skills: {
      technical: [],
      frameworks: [],
      tools: []
    },
    behavioral: {
      githubActivity: 87,
      learningVelocity: 92,
      consistency: 89
    },
    psychometric: {
      openness: 8.2,
      conscientiousness: 7.9,
      extraversion: 6.5,
      agreeableness: 8.1,
      neuroticism: 3.2
    }
  });

  const [parameterCount, setParameterCount] = useState(0);
  const [completeness, setCompleteness] = useState(0);

  useEffect(() => {
    // Simulate parameter counting
    const count = Math.floor(Math.random() * 1000) + 10000;
    setParameterCount(count);
    setCompleteness(87);
  }, []);

  const academicCourses = [
    { name: 'Machine Learning', grade: 'A', credits: 4, difficulty: 9 },
    { name: 'Data Structures', grade: 'A-', credits: 3, difficulty: 8 },
    { name: 'Database Systems', grade: 'A', credits: 3, difficulty: 7 },
    { name: 'Software Engineering', grade: 'B+', credits: 3, difficulty: 6 },
    { name: 'Computer Networks', grade: 'A-', credits: 3, difficulty: 8 }
  ];

  const technicalSkills = [
    { name: 'Python', proficiency: 9, experience: 3 },
    { name: 'JavaScript', proficiency: 8, experience: 2 },
    { name: 'React', proficiency: 8, experience: 2 },
    { name: 'TensorFlow', proficiency: 7, experience: 1 },
    { name: 'SQL', proficiency: 8, experience: 2 },
    { name: 'Docker', proficiency: 6, experience: 1 }
  ];

  const certifications = [
    { name: 'AWS Cloud Practitioner', provider: 'Amazon', credibility: 9.0, date: '2024' },
    { name: 'Machine Learning', provider: 'Coursera', credibility: 8.0, date: '2023' },
    { name: 'Python Programming', provider: 'Udemy', credibility: 6.0, date: '2023' }
  ];

  return (
    <div className="space-y-8">
      {/* Profile Completion Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Profile Builder</h2>
            <p className="text-gray-600">Build your comprehensive 10,000+ parameter profile</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">{parameterCount.toLocaleString()}+</div>
            <div className="text-sm text-gray-600">Active Parameters</div>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Profile Completeness</span>
            <span className="text-sm font-medium text-blue-600">{completeness}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${completeness}%` }}
            ></div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="font-semibold text-gray-900">3,247</div>
            <div className="text-gray-600">Academic</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-900">4,156</div>
            <div className="text-gray-600">Skills</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-900">2,087</div>
            <div className="text-gray-600">Behavioral</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-900">1,357</div>
            <div className="text-gray-600">Psychometric</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Academic Parameters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Academic Parameters</h3>
                <p className="text-sm text-gray-600">3,247 active parameters</p>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">{profileData.academic.gpa}</div>
                <div className="text-sm text-gray-600">Weighted GPA</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">{profileData.academic.attendance}%</div>
                <div className="text-sm text-gray-600">Attendance</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Recent Coursework</h4>
              <div className="space-y-2">
                {academicCourses.slice(0, 3).map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{course.name}</div>
                      <div className="text-sm text-gray-600">{course.credits} credits</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">{course.grade}</div>
                      <div className="text-xs text-gray-500">Difficulty: {course.difficulty}/10</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Certifications</h4>
              <div className="space-y-2">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{cert.name}</div>
                      <div className="text-sm text-gray-600">{cert.provider}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-blue-600">{cert.credibility}/10</div>
                      <div className="text-xs text-gray-500">{cert.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skills Parameters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Code className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Skills Parameters</h3>
                <p className="text-sm text-gray-600">4,156 active parameters</p>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Technical Skills</h4>
              <div className="grid grid-cols-2 gap-3">
                {technicalSkills.map((skill, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{skill.name}</div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-emerald-500 h-2 rounded-full"
                          style={{ width: `${skill.proficiency * 10}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">{skill.proficiency}/10</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{skill.experience} years</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Domain Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {['Machine Learning', 'Web Development', 'Data Analysis', 'Cloud Computing', 'Mobile Development'].map((domain, index) => (
                  <span key={index} className="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full">
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Behavioral Parameters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Github className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Behavioral Parameters</h3>
                <p className="text-sm text-gray-600">2,087 active parameters</p>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-xl font-bold text-purple-600">{profileData.behavioral.githubActivity}</div>
                <div className="text-xs text-gray-600">GitHub Activity</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-xl font-bold text-purple-600">{profileData.behavioral.learningVelocity}</div>
                <div className="text-xs text-gray-600">Learning Velocity</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-xl font-bold text-purple-600">{profileData.behavioral.consistency}</div>
                <div className="text-xs text-gray-600">Consistency</div>
              </div>
            </div>
          </div>
        </div>

        {/* Psychometric Parameters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Brain className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Psychometric Parameters</h3>
                <p className="text-sm text-gray-600">1,357 active parameters</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {Object.entries(profileData.psychometric).map(([trait, score]) => (
                <div key={trait} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {trait === 'neuroticism' ? 'Emotional Stability' : trait}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${(typeof score === 'number' ? score : 5) * 10}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{score}/10</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
          Update Profile
        </button>
        <button className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
          Export Data
        </button>
      </div>
    </div>
  );
};

export default ProfileBuilder;
