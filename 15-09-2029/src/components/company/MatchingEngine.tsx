import React, { useState, useEffect } from 'react';
import { Brain, Zap, Target, TrendingUp, Settings, Play, Pause, BarChart3 } from 'lucide-react';

interface MatchResult {
  studentId: string;
  studentName: string;
  projectId: number;
  projectName: string;
  matchScore: number;
  fairnessScore: number;
  explainability: {
    factors: { name: string; weight: number; score: number; }[];
    reasoning: string[];
  };
}

const MatchingEngine: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('hybrid');
  const [fairnessSettings, setFairnessSettings] = useState({
    genderWeight: 30,
    ethnicityWeight: 25,
    educationWeight: 20,
    geographyWeight: 15,
    ageWeight: 10
  });

  const algorithms = [
    { key: 'hybrid', name: 'Hybrid AI Stack', description: 'LLM + ML + Neural Networks' },
    { key: 'llm', name: 'LLM Only', description: 'Pure language model reasoning' },
    { key: 'collaborative', name: 'Collaborative Filtering', description: 'Based on historical matches' },
    { key: 'cosine', name: 'Cosine Similarity', description: 'Vector-based matching' }
  ];

  const [algorithmPerformance, setAlgorithmPerformance] = useState({
    hybrid: { accuracy: 96, speed: 85, fairness: 94 },
    llm: { accuracy: 88, speed: 60, fairness: 91 },
    collaborative: { accuracy: 82, speed: 95, fairness: 78 },
    cosine: { accuracy: 79, speed: 98, fairness: 82 }
  });

  useEffect(() => {
    // Simulate real-time matching results
    if (isRunning) {
      const interval = setInterval(() => {
        const newResults: MatchResult[] = [
          {
            studentId: 'STU001',
            studentName: 'Sarah Chen',
            projectId: 1,
            projectName: 'AI Recommendation Engine',
            matchScore: Math.floor(Math.random() * 20) + 80,
            fairnessScore: Math.floor(Math.random() * 10) + 90,
            explainability: {
              factors: [
                { name: 'Technical Skills', weight: 35, score: 94 },
                { name: 'Academic Performance', weight: 25, score: 91 },
                { name: 'Experience Match', weight: 20, score: 88 },
                { name: 'Learning Potential', weight: 12, score: 95 },
                { name: 'Cultural Fit', weight: 8, score: 87 }
              ],
              reasoning: [
                'Strong Python and TensorFlow expertise aligns perfectly with project requirements',
                'Academic trajectory in ML shows consistent high performance',
                'Previous project experience demonstrates practical application skills',
                'High learning velocity indicates ability to adapt to new challenges'
              ]
            }
          }
        ];
        setMatchResults(prev => [...newResults, ...prev].slice(0, 10));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isRunning]);

  const handleStartMatching = () => {
    setIsRunning(true);
  };

  const handleStopMatching = () => {
    setIsRunning(false);
  };

  const handleAlgorithmChange = (algorithm: string) => {
    setSelectedAlgorithm(algorithm);
    setMatchResults([]); // Clear results when switching algorithms
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Matching Engine</h2>
            <p className="text-gray-600">Real-time candidate-project matching with fairness optimization</p>
          </div>
          <div className="flex items-center space-x-4">
            {isRunning ? (
              <button 
                onClick={handleStopMatching}
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors duration-200 flex items-center space-x-2"
              >
                <Pause className="h-5 w-5" />
                <span>Stop Matching</span>
              </button>
            ) : (
              <button 
                onClick={handleStartMatching}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center space-x-2"
              >
                <Play className="h-5 w-5" />
                <span>Start AI Matching</span>
              </button>
            )}
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              isRunning ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="font-medium">{isRunning ? 'Running' : 'Stopped'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Algorithm Configuration */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-blue-600" />
              Algorithm Selection
            </h3>
            <div className="space-y-3">
              {algorithms.map((algo) => (
                <div key={algo.key} className="relative">
                  <input
                    type="radio"
                    id={algo.key}
                    name="algorithm"
                    value={algo.key}
                    checked={selectedAlgorithm === algo.key}
                    onChange={() => handleAlgorithmChange(algo.key)}
                    className="sr-only"
                  />
                  <label 
                    htmlFor={algo.key} 
                    className={`block p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedAlgorithm === algo.key 
                        ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{algo.name}</div>
                    <div className="text-sm text-gray-600">{algo.description}</div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Algorithm Performance</h3>
            <div className="space-y-4">
              {Object.entries(algorithmPerformance[selectedAlgorithm as keyof typeof algorithmPerformance]).map(([metric, score]) => (
                <div key={metric}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700 capitalize">{metric}</span>
                    <span className="text-sm font-medium text-gray-900">{score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        metric === 'accuracy' ? 'bg-green-500' :
                        metric === 'speed' ? 'bg-blue-500' :
                        'bg-purple-500'
                      }`}
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fairness Weights</h3>
            <div className="space-y-4">
              {Object.entries(fairnessSettings).map(([category, weight]) => (
                <div key={category}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {category.replace('Weight', '')}
                    </span>
                    <span className="text-sm font-medium text-gray-900">{weight}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={weight}
                    onChange={(e) => setFairnessSettings(prev => ({
                      ...prev,
                      [category]: parseInt(e.target.value)
                    }))}
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Real-time Results */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Real-time Matching Results</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Brain className="h-4 w-4" />
                  <span>{matchResults.length} matches generated</span>
                </div>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {matchResults.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-8 w-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No matches yet</h4>
                  <p className="text-gray-600">Start the AI matching engine to see real-time results</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {matchResults.map((result, index) => (
                    <div key={index} className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-gray-900">{result.studentName}</h4>
                          <p className="text-blue-600 font-medium">{result.projectName}</p>
                          <p className="text-sm text-gray-600">ID: {result.studentId}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-emerald-600">{result.matchScore}%</div>
                          <div className="text-xs text-gray-600">Match Score</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center p-3 bg-emerald-50 rounded-lg">
                          <div className="text-lg font-bold text-emerald-600">{result.matchScore}%</div>
                          <div className="text-xs text-gray-600">AI Match</div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-lg font-bold text-blue-600">{result.fairnessScore}%</div>
                          <div className="text-xs text-gray-600">Fairness</div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h5 className="font-medium text-gray-900 mb-2">Matching Factors</h5>
                        <div className="space-y-2">
                          {result.explainability.factors.map((factor, factorIndex) => (
                            <div key={factorIndex} className="flex items-center justify-between">
                              <span className="text-sm text-gray-700">{factor.name}</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-blue-500 h-2 rounded-full"
                                    style={{ width: `${factor.score}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium text-gray-900 w-8">{factor.score}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">AI Reasoning</h5>
                        <ul className="space-y-1">
                          {result.explainability.reasoning.slice(0, 2).map((reason, reasonIndex) => (
                            <li key={reasonIndex} className="flex items-start space-x-2 text-sm text-gray-700">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="p-3 bg-blue-100 rounded-xl inline-block mb-3">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {matchResults.length > 0 
                  ? Math.round(matchResults.reduce((sum, r) => sum + r.matchScore, 0) / matchResults.length)
                  : 0}%
              </div>
              <div className="text-sm text-gray-600">Avg Match Quality</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="p-3 bg-green-100 rounded-xl inline-block mb-3">
                <BarChart3 className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {matchResults.length > 0 
                  ? Math.round(matchResults.reduce((sum, r) => sum + r.fairnessScore, 0) / matchResults.length)
                  : 0}%
              </div>
              <div className="text-sm text-gray-600">Avg Fairness</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="p-3 bg-purple-100 rounded-xl inline-block mb-3">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{matchResults.length}</div>
              <div className="text-sm text-gray-600">Matches Generated</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchingEngine;
