import { TrendingUp, Target, Users, Clock } from 'lucide-react';
import { Drill } from '../types/drill';

interface StatsPanelProps {
  drills: Drill[];
}

export default function StatsPanel({ drills }: StatsPanelProps) {
  const stats = {
    total: drills.length,
    positions: new Set(drills.map(d => d.position)).size,
    levels: new Set(drills.map(d => d.level)).size,
    avgDuration: Math.round(
      drills.reduce((acc, drill) => {
        const minutes = parseInt(drill.duration.split('-')[0]);
        return acc + minutes;
      }, 0) / drills.length
    )
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <Target className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            <p className="text-sm text-gray-600">Total Drills</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.positions}</p>
            <p className="text-sm text-gray-600">Positions</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-100 p-2 rounded-lg">
            <TrendingUp className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.levels}</p>
            <p className="text-sm text-gray-600">Skill Levels</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-orange-100 p-2 rounded-lg">
            <Clock className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.avgDuration}</p>
            <p className="text-sm text-gray-600">Avg Duration (min)</p>
          </div>
        </div>
      </div>
    </div>
  );
}