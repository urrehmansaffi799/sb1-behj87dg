import { useState, useMemo } from 'react';
import Header from './components/Header';
import PhysicalPrograms from './components/PhysicalPrograms';
import FilterPanel from './components/FilterPanel';
import DrillCard from './components/DrillCard';
import StatsPanel from './components/StatsPanel';
import { drills } from './data/drills';
import { FilterState } from './types/drill';

function App() {
  const [activeTab, setActiveTab] = useState<'drills' | 'physical'>('drills');
  const [filters, setFilters] = useState<FilterState>({
    position: 'all',
    level: 'all',
    category: 'all',
    searchTerm: ''
  });

  const filteredDrills = useMemo(() => {
    return drills.filter(drill => {
      const matchesPosition = filters.position === 'all' || drill.position === filters.position;
      const matchesLevel = filters.level === 'all' || drill.level === filters.level;
      const matchesCategory = filters.category === 'all' || drill.category === filters.category;
      const matchesSearch = filters.searchTerm === '' || 
        drill.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        drill.description.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      return matchesPosition && matchesLevel && matchesCategory && matchesSearch;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex space-x-1 bg-white rounded-lg p-1 shadow-md border border-gray-100 mb-8">
          <button
            onClick={() => setActiveTab('drills')}
            className={`flex-1 px-6 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
              activeTab === 'drills'
                ? 'bg-green-600 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            ⚽ Technical Drills
          </button>
          <button
            onClick={() => setActiveTab('physical')}
            className={`flex-1 px-6 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
              activeTab === 'physical'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            💪 Physical Training
          </button>
        </div>
      </div>

      {activeTab === 'physical' ? (
        <PhysicalPrograms />
      ) : (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Professional Training Drills</h2>
          <p className="text-lg text-gray-600">
            Comprehensive football exercises designed for every position and skill level
          </p>
        </div>

        <StatsPanel drills={filteredDrills} />
        
        <FilterPanel filters={filters} onFiltersChange={setFilters} />
        
        {filteredDrills.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <span className="text-4xl text-gray-400">⚽</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No drills found</h3>
            <p className="text-gray-500">Try adjusting your filters to find more training exercises.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredDrills.map(drill => (
              <DrillCard key={drill.id} drill={drill} />
            ))}
          </div>
        )}
      </main>
      )}
      
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Football Academy. Professional training resources for players and coaches.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;