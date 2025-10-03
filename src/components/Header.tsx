import { Trophy, Users } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Football Academy</h1>
              <p className="text-green-100 text-sm sm:text-base">Professional Training Drills & Exercises</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
            <Users className="h-5 w-5" />
            <span className="text-sm font-medium">Elite Training System</span>
          </div>
        </div>
      </div>
    </header>
  );
}