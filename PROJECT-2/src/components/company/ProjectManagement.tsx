import React, { useState } from 'react';
import { Plus, Building2, Users, Target, Calendar, Settings, Eye, Edit } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  requirements: string[];
  skills: string[];
  duration: string;
  candidates: number;
  matchQuality: number;
  diversityScore: number;
  status: 'draft' | 'active' | 'paused' | 'completed';
  complexity: number;
  learningOpportunity: number;
}

const ProjectManagement: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: 'AI-Powered Recommendation Engine',
      description: 'Build a machine learning system to power our product recommendations with real-time personalization.',
      requirements: ['Python expertise', 'ML experience', 'TensorFlow/PyTorch', 'Data analysis'],
      skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Science'],
      duration: '12 weeks',
      candidates: 23,
      matchQuality: 94,
      diversityScore: 89,
      status: 'active',
      complexity: 8,
      learningOpportunity: 9
    },
    {
      id: 2,
      title: 'Frontend React Dashboard',
      description: 'Develop a responsive admin dashboard with advanced data visualization and real-time updates.',
      requirements: ['React proficiency', 'TypeScript', 'UI/UX skills', 'API integration'],
      skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'REST APIs'],
      duration: '10 weeks',
      candidates: 45,
      matchQuality: 91,
      diversityScore: 95,
      status: 'active',
      complexity: 6,
      learningOpportunity: 7
    },
    {
      id: 3,
      title: 'Cloud Infrastructure Optimization',
      description: 'Optimize our AWS infrastructure for better performance, cost efficiency, and scalability.',
      requirements: ['AWS experience', 'DevOps knowledge', 'Infrastructure as Code', 'Monitoring'],
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Monitoring'],
      duration: '8 weeks',
      candidates: 18,
      matchQuality: 88,
      diversityScore: 87,
      status: 'active',
      complexity: 9,
      learningOpportunity: 8
    },
    {
      id: 4,
      title: 'Mobile App Development',
      description: 'Create a cross-platform mobile application with offline capabilities and push notifications.',
      requirements: ['React Native', 'Mobile development', 'API integration', 'State management'],
      skills: ['React Native', 'JavaScript', 'Mobile Development', 'Redux'],
      duration: '14 weeks',
      candidates: 31,
      matchQuality: 89,
      diversityScore: 92,
      status: 'draft',
      complexity: 7,
      learningOpportunity: 8
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCreateProject = () => {
    setShowCreateForm(true);
  };

  if (showCreateForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => setShowCreateForm(false)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Projects
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Create New Project</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Title</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter project title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>4 weeks</option>
                  <option>6 weeks</option>
                  <option>8 weeks</option>
                  <option>10 weeks</option>
                  <option>12 weeks</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea 
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe the project goals and objectives"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Required Skills</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Python, Machine Learning, TensorFlow"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Complexity Level</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="3">Beginner (1-3)</option>
                  <option value="6">Intermediate (4-6)</option>
                  <option value="9">Advanced (7-9)</option>
                  <option value="10">Expert (10)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Learning Opportunity Score</label>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  defaultValue="7"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Diversity Weight</label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  defaultValue="50"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Skills Focus</span>
                  <span>Diversity Focus</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <button 
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-8 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors duration-200"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Create Project
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (selectedProject) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => setSelectedProject(null)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Projects
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Project Details</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedProject.title}</h3>
              <p className="text-gray-600 mb-4">{selectedProject.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{selectedProject.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{selectedProject.candidates} candidates</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedProject.status)}`}>
                  {selectedProject.status.charAt(0).toUpperCase() + selectedProject.status.slice(1)}
                </span>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
              <Edit className="h-4 w-4" />
              <span>Edit Project</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{selectedProject.matchQuality}%</div>
              <div className="text-sm text-gray-600">Match Quality</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-2xl font-bold text-green-600">{selectedProject.diversityScore}%</div>
              <div className="text-sm text-gray-600">Diversity Score</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-2xl font-bold text-purple-600">{selectedProject.complexity}/10</div>
              <div className="text-sm text-gray-600">Complexity</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <div className="text-2xl font-bold text-orange-600">{selectedProject.learningOpportunity}/10</div>
              <div className="text-sm text-gray-600">Learning Value</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Requirements</h4>
              <ul className="space-y-1">
                {selectedProject.requirements.map((req, index) => (
                  <li key={index} className="flex items-center space-x-2 text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Project Management</h2>
          <p className="text-gray-600">Create and manage internship projects with AI optimization</p>
        </div>
        <button 
          onClick={handleCreateProject}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-blue-600">{projects.length}</div>
          <div className="text-sm text-gray-600">Total Projects</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-green-600">{projects.filter(p => p.status === 'active').length}</div>
          <div className="text-sm text-gray-600">Active</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-purple-600">{projects.reduce((sum, p) => sum + p.candidates, 0)}</div>
          <div className="text-sm text-gray-600">Total Candidates</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-orange-600">{Math.round(projects.reduce((sum, p) => sum + p.matchQuality, 0) / projects.length)}%</div>
          <div className="text-sm text-gray-600">Avg Match Quality</div>
        </div>
      </div>

      {/* Projects List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900">Your Projects</h3>
          <p className="text-gray-600">Monitor and optimize your internship projects</p>
        </div>

        <div className="divide-y divide-gray-100">
          {projects.map((project) => (
            <div key={project.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Building2 className="h-5 w-5 text-gray-400" />
                    <h4 className="text-lg font-semibold text-gray-900">{project.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{project.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{project.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{project.candidates} candidates</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">Match Quality</span>
                  <span className="font-semibold text-blue-600">{project.matchQuality}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Diversity Score</span>
                  <span className="font-semibold text-green-600">{project.diversityScore}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm text-gray-700">Complexity</span>
                  <span className="font-semibold text-purple-600">{project.complexity}/10</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.slice(0, 4).map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-md">
                    {skill}
                  </span>
                ))}
                {project.skills.length > 4 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-md">
                    +{project.skills.length - 4} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewProject(project)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center space-x-1">
                    <Settings className="h-4 w-4" />
                    <span>Configure</span>
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  Learning Value: <span className="font-medium text-orange-600">{project.learningOpportunity}/10</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectManagement;
