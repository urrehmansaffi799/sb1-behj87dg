import { useState } from 'react';
import { Dumbbell, Filter, Target } from 'lucide-react';
import PhysicalProgramCard from './PhysicalProgramCard';
import FitnessAssessment from './FitnessAssessment';
import { physicalPrograms } from '../data/physicalPrograms';
import { Level } from '../types/drill';

const levels: { value: Level | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All Levels', color: 'bg-gray-100 text-gray-700' },
  { value: 'beginner', label: 'Beginner', color: 'bg-green-100 text-green-700' },
  { value: 'intermediate', label: 'Intermediate', color: 'bg-blue-100 text-blue-700' },
  { value: 'semi-pro', label: 'Semi-Pro', color: 'bg-orange-100 text-orange-700' },
  { value: 'academy', label: 'Academy', color: 'bg-purple-100 text-purple-700' },
  { value: 'pro', label: 'Professional', color: 'bg-red-100 text-red-700' }
];

export default function PhysicalPrograms() {
  const [selectedLevel, setSelectedLevel] = useState<Level | 'all'>('all');
  const [showAssessment, setShowAssessment] = useState(false);
  const [recommendedLevel, setRecommendedLevel] = useState<Level | null>(null);

  const filteredPrograms = selectedLevel === 'all' 
    ? physicalPrograms 
    : physicalPrograms.filter(program => program.level === selectedLevel);

  const handleAssessmentComplete = (level: Level) => {
    setRecommendedLevel(level);
    setSelectedLevel(level);
    setShowAssessment(false);
  };

  if (showAssessment) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FitnessAssessment onAssessmentComplete={handleAssessmentComplete} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Dumbbell className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Physical Training Programs</h2>
            <p className="text-lg text-gray-600">
              Comprehensive fitness development for every level
            </p>
          </div>
        </div>

        {/* Assessment CTA */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Not sure which level to start with?
                </h3>
                <p className="text-gray-600">
                  Take our fitness assessment to find your ideal starting point
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAssessment(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Take Assessment
            </button>
          </div>
          {recommendedLevel && (
            <div className="mt-4 p-3 bg-white rounded-lg border border-green-200">
              <p className="text-sm text-green-700">
                <strong>Assessment Result:</strong> We recommend starting with the{' '}
                <span className="font-semibold">
                  {recommendedLevel.charAt(0).toUpperCase() + recommendedLevel.slice(1).replace('-', ' ')}
                </span>{' '}
                level program.
              </p>
            </div>
          )}
        </div>

        {/* Level Filter */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filter by Level</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {levels.map((level) => (
              <button
                key={level.value}
                onClick={() => setSelectedLevel(level.value)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative ${
                  selectedLevel === level.value
                    ? 'ring-2 ring-blue-500 ' + level.color
                    : level.color + ' hover:ring-2 hover:ring-gray-300'
                }`}
              >
                {level.label}
                {recommendedLevel === level.value && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Programs Grid */}
      <div className="grid gap-8">
        {filteredPrograms.map(program => (
          <PhysicalProgramCard key={program.level} program={program} />
        ))}
      </div>

      {filteredPrograms.length === 0 && (
        <div className="text-center py-16">
          <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <Dumbbell className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No programs found</h3>
          <p className="text-gray-500">Try selecting a different level.</p>
        </div>
      )}
    </div>
  );
}