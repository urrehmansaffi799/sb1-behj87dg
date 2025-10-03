import { Clock, Users, TrendingUp, Target, Zap, Heart, Dumbbell } from 'lucide-react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { PhysicalProgram } from '../types/drill';

interface PhysicalProgramCardProps {
  program: PhysicalProgram;
  useGymAlternatives?: boolean;
}

const levelColors = {
  beginner: 'bg-green-100 text-green-700 border-green-200',
  intermediate: 'bg-blue-100 text-blue-700 border-blue-200',
  'semi-pro': 'bg-orange-100 text-orange-700 border-orange-200',
  academy: 'bg-purple-100 text-purple-700 border-purple-200',
  pro: 'bg-red-100 text-red-700 border-red-200'
};

const categoryIcons = {
  stamina: { icon: Heart, color: 'text-red-600', bg: 'bg-red-50' },
  speed: { icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  core: { icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
  upperBody: { icon: Dumbbell, color: 'text-purple-600', bg: 'bg-purple-50' },
  lowerBody: { icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' }
};

export default function PhysicalProgramCard({ program, useGymAlternatives = false }: PhysicalProgramCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const categories = [
    { key: 'stamina', name: 'Stamina', exercises: program.stamina },
    { key: 'speed', name: 'Speed', exercises: program.speed },
    { key: 'core', name: 'Core', exercises: program.core },
    { key: 'upperBody', name: 'Upper Body', exercises: program.upperBody },
    { key: 'lowerBody', name: 'Lower Body', exercises: program.lowerBody }
  ];

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {program.level.charAt(0).toUpperCase() + program.level.slice(1)} Level Program
            </h3>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{program.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{program.sessionsPerWeek} sessions/week</span>
              </div>
            </div>
          </div>
          <span className={`px-4 py-2 text-sm font-semibold rounded-full border ${levelColors[program.level]}`}>
            {program.progressionTimeframe}
          </span>
        </div>

        {/* Next Level Requirements */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="font-semibold text-gray-800 mb-2 flex items-center space-x-2">
            <Target className="h-4 w-4 text-blue-600" />
            <span>Progression Requirements:</span>
          </h4>
          <ul className="space-y-1">
            {program.nextLevelRequirements.map((requirement, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>{requirement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Expandable Toggle */}
      <div className="px-6 py-4 border-b border-gray-100">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-left hover:bg-gray-50 rounded-lg p-2 transition-colors duration-200"
        >
          <span className="text-sm font-semibold text-gray-700">
            {isExpanded ? 'Hide Exercise Details' : 'Show Exercise Details'}
          </span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-gray-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-500" />
          )}
        </button>
      </div>

      {/* Collapsible Exercise Categories */}
      {isExpanded && (
        <div className="p-6 space-y-6">
          {categories.map(({ key, name, exercises }) => {
            const categoryConfig = categoryIcons[key as keyof typeof categoryIcons];
            const IconComponent = categoryConfig.icon;
            
            return (
              <div key={key} className={`rounded-lg p-4 ${categoryConfig.bg}`}>
                <div className="flex items-center space-x-2 mb-4">
                  <IconComponent className={`h-5 w-5 ${categoryConfig.color}`} />
                  <h4 className="font-semibold text-gray-800">{name} Training</h4>
                </div>
                
                <div className="grid gap-4">
                  {exercises.map((exercise, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                      {(() => {
                        // Check if we should use gym alternative for speed, upper body, or lower body
                        const shouldUseGymAlternative = useGymAlternatives && 
                          (key === 'speed' || key === 'upperBody' || key === 'lowerBody') && 
                          exercise.gymAlternative;
                        
                        const displayExercise = shouldUseGymAlternative ? {
                          ...exercise.gymAlternative,
                          progression: exercise.gymAlternative.progression
                        } : exercise;

                        return (
                          <>
                            <div className="flex items-center space-x-2 mb-2">
                              <h5 className="font-medium text-gray-900">{displayExercise.name}</h5>
                              {shouldUseGymAlternative && (
                                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">
                                  GYM
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                              {displayExercise.sets} sets × {displayExercise.reps}
                            </div>
                            <div className="text-xs text-gray-500 mb-2">Rest: {displayExercise.rest}</div>
                            <p className="text-sm text-gray-700 mb-2">{displayExercise.description}</p>
                            
                            {shouldUseGymAlternative && exercise.gymAlternative.equipment && (
                              <div className="mb-2">
                                <span className="text-xs font-medium text-blue-700">Equipment: </span>
                                <span className="text-xs text-blue-600">
                                  {exercise.gymAlternative.equipment.join(', ')}
                                </span>
                              </div>
                            )}
                            
                            <div className="bg-green-50 rounded p-2">
                              <span className="text-xs text-green-600">{displayExercise.progression}</span>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}