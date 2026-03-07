import React, { useState } from 'react';
import { Settings, Brain, Sliders, Zap, Target, TrendingUp, Save, RotateCcw } from 'lucide-react';
const AlgorithmTuning: React.FC = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('hybrid');
  const [tuningMode, setTuningMode] = useState('manual');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [algorithmWeights, setAlgorithmWeights] = useState({
    hybrid: {
      llm_reasoning: 40,
      cosine_similarity: 25,
      collaborative_filtering: 20,
      neural_network: 15
    },
    fairness: {
      demographic_parity: 30,
      equal_opportunity: 25,
      equalized_odds: 20,
      individual_fairness: 15,
      calibration: 10
    },
    parameters: {
      technical_skills: 35,
      academic_performance: 25,
      behavioral_traits: 20,
      cultural_fit: 12,
      diversity_bonus: 8
    }
  });
  const [performanceMetrics, setPerformanceMetrics] = useState({
    accuracy: 94.2,
    fairness_score: 96.7,
    speed: 245,
    user_satisfaction: 4.6,
    bias_level: 3.4
  });
  const [hyperparameters, setHyperparameters] = useState({
    learning_rate: 0.001,
    batch_size: 32,
    dropout_rate: 0.2,
    regularization: 0.01,
    temperature: 0.8,
    top_k: 50,
    diversity_threshold: 0.3,
    fairness_lambda: 0.5
  });
  const tuningHistory = [
    {
      timestamp: '2025-01-15 14:30',
      change: 'Increased diversity_bonus weight from 5% to 8%',
      impact: 'Fairness score improved by 2.3%',
      performance_change: '+2.3% fairness, -0.1% accuracy'
    },
    {
      timestamp: '2025-01-15 12:15',
      change: 'Adjusted learning_rate from 0.002 to 0.001',
      impact: 'Model convergence stabilized',
      performance_change: '+1.8% accuracy, +0.5% speed'
    },
    {
      timestamp: '2025-01-15 09:45',
      change: 'Reduced technical_skills weight from 40% to 35%',
      impact: 'Better balance across parameter categories',
      performance_change: '+3.1% fairness, -0.8% accuracy'
    }
  ];
  const autoTuningRecommendations = [
    {
      parameter: 'diversity_bonus',
      current_value: 8,
      recommended_value: 12,
      expected_impact: '+4.2% fairness score',
      confidence: 87,
      reasoning: 'Analysis shows underrepresentation in recent matches'
    },
    {
      parameter: 'learning_rate',
      current_value: 0.001,
      recommended_value: 0.0008,
      expected_impact: '+1.5% accuracy',
      confidence: 92,
      reasoning: 'Model showing signs of overfitting with current rate'
    },
    {
      parameter: 'fairness_lambda',
      current_value: 0.5,
      recommended_value: 0.6,
      expected_impact: '+2.8% bias reduction',
      confidence: 79,
      reasoning: 'Recent bias incidents suggest stronger fairness constraint needed'
    }
  ];
  const handleWeightChange = (category: string, parameter: string, value: number) => {
    setAlgorithmWeights(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [parameter]: value
      }
    }));
    setHasUnsavedChanges(true);
  };
  const handleHyperparameterChange = (parameter: string, value: number) => {
    setHyperparameters(prev => ({
      ...prev,
      [parameter]: value
    }));
    setHasUnsavedChanges(true);
  };
  const handleSaveChanges = () => {
    // Simulate saving changes
    setHasUnsavedChanges(false);
    // Update performance metrics based on changes
    setPerformanceMetrics(prev => ({
      ...prev,
      accuracy: prev.accuracy + (Math.random() - 0.5) * 2,
      fairness_score: prev.fairness_score + (Math.random() - 0.5) * 2,
      bias_level: Math.max(0, prev.bias_level + (Math.random() - 0.5) * 1)
    }));
  };
  const handleResetToDefaults = () => {
    // Reset to default values
    setHasUnsavedChanges(false);
  };
  const applyRecommendation = (recommendation: any) => {
    if (recommendation.parameter in hyperparameters) {
      handleHyperparameterChange(recommendation.parameter, recommendation.recommended_value);
    }
  };
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Algorithm Tuning Center</h2>
            <p className="text-gray-600">Fine-tune AI parameters for optimal performance and fairness</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={tuningMode} 
              onChange={(e) => setTuningMode(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="manual">Manual Tuning</option>
              <option value="auto">Auto-Optimization</option>
              <option value="guided">Guided Tuning</option>
            </select>
            {hasUnsavedChanges && (
              <div className="flex items-center space-x-2">
                <button 
                  onClick={handleResetToDefaults}
                  className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center space-x-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset</span>
                </button>
                <button 
                  onClick={handleSaveChanges}
                  className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {Object.entries(performanceMetrics).map(([metric, value]) => (
          <div key={metric} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="p-3 bg-blue-100 rounded-xl inline-block mb-3">
              {metric === 'accuracy' && <Target className="h-6 w-6 text-blue-600" />}
              {metric === 'fairness_score' && <Brain className="h-6 w-6 text-blue-600" />}
              {metric === 'speed' && <Zap className="h-6 w-6 text-blue-600" />}
              {metric === 'user_satisfaction' && <TrendingUp className="h-6 w-6 text-blue-600" />}
              {metric === 'bias_level' && <Settings className="h-6 w-6 text-blue-600" />}
            </div>
            <div className={`text-2xl font-bold mb-1 ${
              metric === 'bias_level' ? 'text-red-600' : 'text-gray-900'
            }`}>
              {metric === 'speed' ? `${Math.round(value)}ms` :
               metric === 'user_satisfaction' ? `${value.toFixed(1)}/5` :
               `${value.toFixed(1)}%`}
            </div>
            <div className="text-sm text-gray-600 capitalize">{metric.replace('_', ' ')}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Algorithm Weights */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <Sliders className="h-5 w-5 mr-2 text-blue-600" />
            Algorithm Component Weights
          </h3>
          
          <div className="space-y-6">
            {Object.entries(algorithmWeights).map(([category, weights]) => (
              <div key={category}>
                <h4 className="font-medium text-gray-900 mb-3 capitalize">{category.replace('_', ' ')}</h4>
                <div className="space-y-3">
                  {Object.entries(weights).map(([param, weight]) => (
                    <div key={param}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-700 capitalize">{param.replace('_', ' ')}</span>
                        <span className="text-sm font-medium text-gray-900">{weight}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        value={weight}
                        onChange={(e) => handleWeightChange(category, param, parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Hyperparameters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <Settings className="h-5 w-5 mr-2 text-purple-600" />
            Hyperparameter Tuning
          </h3>
          
          <div className="space-y-4">
            {Object.entries(hyperparameters).map(([param, value]) => (
              <div key={param} className="p-4 bg-gray-50 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900 capitalize">{param.replace('_', ' ')}</span>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => handleHyperparameterChange(param, parseFloat(e.target.value))}
                    step={param.includes('rate') || param.includes('threshold') || param.includes('lambda') ? 0.001 : 1}
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
                <div className="text-xs text-gray-600">
                  {param === 'learning_rate' && 'Controls how quickly the model learns (0.0001 - 0.01)'}
                  {param === 'batch_size' && 'Number of samples processed together (16 - 128)'}
                  {param === 'dropout_rate' && 'Prevents overfitting (0.1 - 0.5)'}
                  {param === 'regularization' && 'L2 regularization strength (0.001 - 0.1)'}
                  {param === 'temperature' && 'Controls randomness in generation (0.1 - 2.0)'}
                  {param === 'top_k' && 'Limits vocabulary for generation (10 - 100)'}
                  {param === 'diversity_threshold' && 'Minimum diversity score required (0.1 - 0.9)'}
                  {param === 'fairness_lambda' && 'Fairness constraint strength (0.1 - 1.0)'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Auto-Tuning Recommendations */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">AI-Powered Tuning Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {autoTuningRecommendations.map((rec, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900 capitalize">{rec.parameter.replace('_', ' ')}</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  rec.confidence >= 90 ? 'bg-green-100 text-green-800' :
                  rec.confidence >= 80 ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {rec.confidence}% confidence
                </span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Current:</span>
                  <span className="text-sm font-medium text-gray-900">{rec.current_value}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Recommended:</span>
                  <span className="text-sm font-medium text-blue-600">{rec.recommended_value}</span>
                </div>
                <div className="text-sm text-green-600 font-medium">{rec.expected_impact}</div>
              </div>
              
              <p className="text-sm text-gray-700 mb-4">{rec.reasoning}</p>
              
              <button 
                onClick={() => applyRecommendation(rec)}
                className="w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Apply Recommendation
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* Tuning History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Tuning History</h3>
        <div className="space-y-4">
          {tuningHistory.map((entry, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Settings className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">Parameter Adjustment</h4>
                  <span className="text-xs text-gray-500">{entry.timestamp}</span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{entry.change}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">{entry.impact}</span>
                  <span className="text-xs text-gray-600">{entry.performance_change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* A/B Testing Results */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">A/B Testing Results</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-xl p-6">
            <h4 className="font-medium text-gray-900 mb-4">Current Configuration (Control)</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Match Accuracy:</span>
                <span className="text-sm font-medium text-gray-900">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Fairness Score:</span>
                <span className="text-sm font-medium text-gray-900">96.7%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">User Satisfaction:</span>
                <span className="text-sm font-medium text-gray-900">4.6/5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Response Time:</span>
                <span className="text-sm font-medium text-gray-900">245ms</span>
              </div>
            </div>
          </div>
          
          <div className="border border-blue-200 rounded-xl p-6 bg-blue-50">
            <h4 className="font-medium text-gray-900 mb-4">Experimental Configuration (Test)</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Match Accuracy:</span>
                <span className="text-sm font-medium text-green-600">95.1% (+0.9%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Fairness Score:</span>
                <span className="text-sm font-medium text-green-600">97.8% (+1.1%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">User Satisfaction:</span>
                <span className="text-sm font-medium text-green-600">4.8/5 (+0.2)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Response Time:</span>
                <span className="text-sm font-medium text-red-600">289ms (+44ms)</span>
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Deploy to Production
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AlgorithmTuning;
