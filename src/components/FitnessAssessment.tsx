import { useState } from 'react';
import { CheckCircle, Clock, Target, AlertCircle, Play, RotateCcw } from 'lucide-react';
import { fitnessTests, assessmentGuidelines } from '../data/fitnessAssessment';
import { Level, AssessmentResult } from '../types/drill';

interface FitnessAssessmentProps {
  onAssessmentComplete: (recommendedLevel: Level) => void;
}

const levelColors = {
  beginner: 'bg-green-100 text-green-700 border-green-200',
  intermediate: 'bg-blue-100 text-blue-700 border-blue-200',
  'semi-pro': 'bg-orange-100 text-orange-700 border-orange-200',
  academy: 'bg-purple-100 text-purple-700 border-purple-200',
  pro: 'bg-red-100 text-red-700 border-red-200'
};

const levelOrder: Level[] = ['beginner', 'intermediate', 'semi-pro', 'academy', 'pro'];

export default function FitnessAssessment({ onAssessmentComplete }: FitnessAssessmentProps) {
  const [currentStep, setCurrentStep] = useState<'intro' | 'testing' | 'results'>('intro');
  const [currentTestIndex, setCurrentTestIndex] = useState(0);
  const [results, setResults] = useState<AssessmentResult[]>([]);
  const [userInput, setUserInput] = useState('');

  const handleTestResult = (score: string) => {
    const test = fitnessTests[currentTestIndex];
    
    // Determine recommended level based on score
    let recommendedLevel: Level = 'beginner';
    
    // Simple scoring logic - in a real app, this would be more sophisticated
    const levels = Object.keys(test.scoring) as Level[];
    for (const level of levels) {
      if (score.toLowerCase().includes(level) || 
          (level === 'beginner' && (score.includes('less') || score.includes('0-') || score.includes('cannot')))) {
        recommendedLevel = level;
        break;
      }
    }

    const result: AssessmentResult = {
      testName: test.name,
      userScore: score,
      recommendedLevel,
    };

    const newResults = [...results, result];
    setResults(newResults);
    setUserInput('');

    if (currentTestIndex < fitnessTests.length - 1) {
      setCurrentTestIndex(currentTestIndex + 1);
    } else {
      // Calculate overall recommendation (most conservative level)
      const overallLevel = newResults.reduce((lowest, result) => {
        const currentIndex = levelOrder.indexOf(result.recommendedLevel);
        const lowestIndex = levelOrder.indexOf(lowest);
        return currentIndex < lowestIndex ? result.recommendedLevel : lowest;
      }, 'pro' as Level);
      
      setCurrentStep('results');
      onAssessmentComplete(overallLevel);
    }
  };

  const resetAssessment = () => {
    setCurrentStep('intro');
    setCurrentTestIndex(0);
    setResults([]);
    setUserInput('');
  };

  const getOverallRecommendation = (): Level => {
    if (results.length === 0) return 'beginner';
    
    return results.reduce((lowest, result) => {
      const currentIndex = levelOrder.indexOf(result.recommendedLevel);
      const lowestIndex = levelOrder.indexOf(lowest);
      return currentIndex < lowestIndex ? result.recommendedLevel : lowest;
    }, 'pro' as Level);
  };

  if (currentStep === 'intro') {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-8">
        <div className="text-center mb-8">
          <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Target className="h-10 w-10 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Fitness Assessment</h2>
          <p className="text-lg text-gray-600">
            Complete these tests to find your ideal starting level
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              Instructions
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {assessmentGuidelines.instructions.map((instruction, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <Target className="h-5 w-5 text-blue-600 mr-2" />
              Interpretation
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {assessmentGuidelines.interpretation.map((point, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-red-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
              Safety
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {assessmentGuidelines.safety.map((safety, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-red-600 font-bold">•</span>
                  <span>{safety}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => setCurrentStep('testing')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 mx-auto"
          >
            <Play className="h-5 w-5" />
            <span>Start Assessment</span>
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'testing') {
    const currentTest = fitnessTests[currentTestIndex];
    
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-8">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Test {currentTestIndex + 1} of {fitnessTests.length}
            </h2>
            <div className="bg-gray-100 rounded-full px-4 py-2">
              <span className="text-sm font-medium text-gray-600">
                {Math.round(((currentTestIndex) / fitnessTests.length) * 100)}% Complete
              </span>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentTestIndex) / fitnessTests.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">{currentTest.name}</h3>
          <p className="text-gray-600 mb-4">{currentTest.description}</p>
          
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h4 className="font-semibold text-gray-800 mb-3">Instructions:</h4>
            <ol className="space-y-2">
              {currentTest.instructions.map((instruction, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-700">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
              <AlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
              Tips:
            </h4>
            <ul className="space-y-1">
              {currentTest.tips.map((tip, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start space-x-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-800 mb-4">Scoring Guidelines:</h4>
            <div className="grid gap-3">
              {Object.entries(currentTest.scoring).map(([level, criteria]) => (
                <div key={level} className={`p-3 rounded-lg border ${levelColors[level as Level]}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium capitalize">{level.replace('-', ' ')}</span>
                    <span className="text-sm">{criteria}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-800 mb-3">Record Your Result:</h4>
          <div className="flex space-x-4">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Enter your result (e.g., '2 minutes 30 seconds' or '25 push-ups')"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={() => handleTestResult(userInput)}
              disabled={!userInput.trim()}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
            >
              Next Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results step
  const overallLevel = getOverallRecommendation();
  
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-8">
      <div className="text-center mb-8">
        <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Assessment Complete!</h2>
        <p className="text-lg text-gray-600">
          Here are your results and recommended starting level
        </p>
      </div>

      <div className="mb-8">
        <div className={`p-6 rounded-lg border-2 ${levelColors[overallLevel]} text-center mb-6`}>
          <h3 className="text-2xl font-bold mb-2">
            Recommended Level: {overallLevel.charAt(0).toUpperCase() + overallLevel.slice(1).replace('-', ' ')}
          </h3>
          <p className="text-sm opacity-80">
            Based on your lowest scoring test for safe progression
          </p>
        </div>

        <div className="grid gap-4">
          <h4 className="font-semibold text-gray-800">Individual Test Results:</h4>
          {results.map((result, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <span className="font-medium text-gray-800">{result.testName}</span>
                <p className="text-sm text-gray-600">Result: {result.userScore}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${levelColors[result.recommendedLevel]}`}>
                {result.recommendedLevel.charAt(0).toUpperCase() + result.recommendedLevel.slice(1).replace('-', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex space-x-4 justify-center">
        <button
          onClick={resetAssessment}
          className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <RotateCcw className="h-5 w-5" />
          <span>Retake Assessment</span>
        </button>
        <button
          onClick={() => onAssessmentComplete(overallLevel)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
        >
          View My Program
        </button>
      </div>
    </div>
  );
}