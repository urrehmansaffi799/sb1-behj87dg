import { Clock, Users, CheckCircle, Target, TrendingUp } from 'lucide-react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Drill } from '../types/drill';

interface DrillCardProps {
  drill: Drill;
}

const levelColors = {
  beginner: 'bg-green-100 text-green-700 border-green-200',
  intermediate: 'bg-blue-100 text-blue-700 border-blue-200',
  'semi-pro': 'bg-orange-100 text-orange-700 border-orange-200',
  academy: 'bg-purple-100 text-purple-700 border-purple-200',
  pro: 'bg-red-100 text-red-700 border-red-200'
};

const positionIcons = {
  goalkeeper: '🥅',
  defender: '🛡️',
  midfielder: '⚽',
  forward: '🎯'
};

export default function DrillCard({ drill }: DrillCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:transform hover:-translate-y-1">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{positionIcons[drill.position]}</span>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{drill.name}</h3>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${levelColors[drill.level]}`}>
                  {drill.level.charAt(0).toUpperCase() + drill.level.slice(1)}
                </span>
                <span className="text-sm text-gray-500 capitalize">{drill.position}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-1 text-gray-600">
            <Clock className="h-4 w-4" />
            <span className="text-sm font-medium">{drill.duration}</span>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">{drill.description}</p>
      </div>

      {/* Expandable Toggle */}
      <div className="px-6 py-4 border-b border-gray-100">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-left hover:bg-gray-50 rounded-lg p-2 transition-colors duration-200"
        >
          <span className="text-sm font-semibold text-gray-700">
            {isExpanded ? 'Hide Details' : 'Show Setup & Execution Details'}
          </span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-gray-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-500" />
          )}
        </button>
      </div>

      {/* Collapsible Content */}
      {isExpanded && (
        <>
          {/* Setup Diagram */}
          <div className="px-6 py-4 bg-blue-50 border-b border-gray-100">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">S</span>
              </div>
              <span className="text-sm font-semibold text-gray-700">Field Setup:</span>
            </div>
            <pre className="text-xs text-gray-700 font-mono leading-tight overflow-x-auto whitespace-pre-wrap bg-white p-3 rounded border">
{drill.setup}
            </pre>
          </div>

          {/* Execution Diagram */}
          <div className="px-6 py-4 bg-green-50 border-b border-gray-100">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">E</span>
              </div>
              <span className="text-sm font-semibold text-gray-700">Execution:</span>
            </div>
            <pre className="text-xs text-gray-700 font-mono leading-tight overflow-x-auto whitespace-pre-wrap bg-white p-3 rounded border">
{drill.execution}
            </pre>
          </div>
        </>
      )}
      
      {/* Equipment */}
      <div className="px-6 py-4 bg-gray-50">
        <div className="flex items-center space-x-2 mb-2">
          <Users className="h-4 w-4 text-gray-600" />
          <span className="text-sm font-semibold text-gray-700">Equipment Needed:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {drill.equipment.map((item, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-white text-xs text-gray-600 rounded-md border border-gray-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Target className="h-4 w-4 text-green-600" />
          <span className="text-sm font-semibold text-gray-700">Instructions:</span>
        </div>
        <ol className="space-y-2">
          {drill.instructions.map((instruction, index) => (
            <li key={index} className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">
                {index + 1}
              </span>
              <span className="text-sm text-gray-700 leading-relaxed">{instruction}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Benefits */}
      <div className="px-6 pb-6">
        <div className="flex items-center space-x-2 mb-3">
          <TrendingUp className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-semibold text-gray-700">Benefits:</span>
        </div>
        <ul className="space-y-1">
          {drill.benefits.map((benefit, index) => (
            <li key={index} className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-600">{benefit}</span>
            </li>
          ))}
        </ul>

        {drill.variations && (
          <div className="mt-4">
            <span className="text-sm font-semibold text-gray-700 mb-2 block">Variations:</span>
            <ul className="space-y-1">
              {drill.variations.map((variation, index) => (
                <li key={index} className="text-sm text-gray-600 pl-2 border-l-2 border-gray-200">
                  {variation}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}