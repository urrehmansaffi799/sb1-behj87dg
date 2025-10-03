import { Search, Filter } from 'lucide-react';
import { FilterState, Position, Level, Category } from '../types/drill';

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const positions: { value: Position | 'all'; label: string }[] = [
  { value: 'all', label: 'All Positions' },
  { value: 'goalkeeper', label: 'Goalkeeper' },
  { value: 'defender', label: 'Defender' },
  { value: 'midfielder', label: 'Midfielder' },
  { value: 'forward', label: 'Forward' }
];

const levels: { value: Level | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All Levels', color: 'bg-gray-100 text-gray-700' },
  { value: 'beginner', label: 'Beginner', color: 'bg-green-100 text-green-700' },
  { value: 'intermediate', label: 'Intermediate', color: 'bg-blue-100 text-blue-700' },
  { value: 'semi-pro', label: 'Semi-Pro', color: 'bg-orange-100 text-orange-700' },
  { value: 'academy', label: 'Academy', color: 'bg-purple-100 text-purple-700' },
  { value: 'pro', label: 'Professional', color: 'bg-red-100 text-red-700' }
];

const categories: { value: Category | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All Categories', icon: '⚽' },
  { value: 'basic-dribbling', label: 'Basic Dribbling', icon: '🏃' },
  { value: 'basic-ball-control', label: 'Ball Control', icon: '🤹' },
  { value: 'shooting', label: 'Shooting', icon: '⚽' },
  { value: 'basic-passing', label: 'Basic Passing', icon: '🎯' }
];
export default function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
      <div className="flex items-center space-x-2 mb-6">
        <Filter className="h-5 w-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-900">Filter Drills</h2>
      </div>
      
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search drills..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            value={filters.searchTerm}
            onChange={(e) => onFiltersChange({ ...filters, searchTerm: e.target.value })}
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => onFiltersChange({ ...filters, category: category.value })}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                  filters.category === category.value
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{category.icon}</span>
                <span className="hidden sm:inline">{category.label}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Position Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Position</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {positions.map((position) => (
              <button
                key={position.value}
                onClick={() => onFiltersChange({ ...filters, position: position.value })}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  filters.position === position.value
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {position.label}
              </button>
            ))}
          </div>
        </div>

        {/* Level Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Level</label>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {levels.map((level) => (
              <button
                key={level.value}
                onClick={() => onFiltersChange({ ...filters, level: level.value })}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  filters.level === level.value
                    ? 'ring-2 ring-green-500 ' + level.color
                    : level.color + ' hover:ring-2 hover:ring-gray-300'
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}