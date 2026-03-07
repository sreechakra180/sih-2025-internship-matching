import React, { useState } from 'react';
  import { AlertCircle, CheckCircle } from 'lucide-react';

  const ProjectCreation: React.FC = () => {
    const [jobDescription, setJobDescription] = useState('');
    const [riskLevel, setRiskLevel] = useState<'low' | 'medium' | 'high'>('low');
    const [riskFactors, setRiskFactors] = useState<string[]>([]);

    const analyzeJobDescription = () => {
      // Simulate AI-powered scam detection
      const keywords = ['payment', 'urgent', 'guaranteed', 'easy money', 'work from home', 'no experience'];
      const matches = keywords.filter(keyword => jobDescription.toLowerCase().includes(keyword));
      setRiskFactors(matches);
      setRiskLevel(matches.length > 2 ? 'high' : matches.length > 0 ? 'medium' : 'low');
    };

    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Create New Project</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <textarea 
            value={jobDescription} 
            onChange={(e) => setJobDescription(e.target.value)} 
            className="w-full p-2 border border-gray-300 rounded-lg" 
            placeholder="Enter job description" 
            rows={8}
          />
          <button onClick={analyzeJobDescription} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Analyze for Scams
          </button>

          {riskFactors.length > 0 && (
            <div className="mt-4">
              <h3 className="text-lg font-medium text-gray-900">Risk Factors</h3>
              <ul className="list-disc list-inside">
                {riskFactors.map((factor, index) => (
                  <li key={index} className="text-red-600">{factor}</li>
                ))}
              </ul>
              <div className={`text-center mt-2 ${
                riskLevel === 'low' ? 'text-green-600' :
                riskLevel === 'medium' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {riskLevel === 'low' ? <CheckCircle className="h-5 w-5 inline-block mr-2" /> : <AlertCircle className="h-5 w-5 inline-block mr-2" />}
                Risk Level: {riskLevel}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  export default ProjectCreation;
