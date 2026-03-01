import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageCard } from '../components/Tours/PackageCard';
import TourModal from '../components/Tours/TourModal';
import { Search, Filter, MapPin, X, Clock, Calendar, ChevronRight, Star, Info, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TOURS_DATA } from '../data/tours';

export default function Tours() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedDuration, setSelectedDuration] = useState<string>('All');
  const [selectedTour, setSelectedTour] = useState<any>(null);

  useEffect(() => {
    const query = searchParams.get('search');
    if (query !== null) {
      setSearchTerm(query);
    }
  }, [searchParams]);

  const categories = ['Trekking', 'Tour', 'Wildlife'];
  const difficulties = ['All', 'Easy', 'Moderate', 'Challenging'];
  const durations = ['All', '1-5 Days', '6-10 Days', '11-15 Days', '15+ Days'];

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredTours = useMemo(() => {
    return TOURS_DATA.filter(tour => {
      const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(tour.category);
      const matchesDifficulty = selectedDifficulty === 'All' || tour.difficulty === selectedDifficulty;
      
      let matchesDuration = true;
      if (selectedDuration !== 'All') {
        const days = parseInt(tour.duration.split(' ')[0]);
        if (selectedDuration === '1-5 Days') matchesDuration = days >= 1 && days <= 5;
        else if (selectedDuration === '6-10 Days') matchesDuration = days >= 6 && days <= 10;
        else if (selectedDuration === '11-15 Days') matchesDuration = days >= 11 && days <= 15;
        else if (selectedDuration === '15+ Days') matchesDuration = days > 15;
      }

      return matchesSearch && matchesCategory && matchesDifficulty && matchesDuration;
    });
  }, [searchTerm, selectedCategories, selectedDifficulty, selectedDuration]);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 pt-32 md:pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Short Treks & Tours</h1>
          <p className="text-slate-500 max-w-2xl">
            Discover Nepal's most famous destinations with our curated short treks and tours. Perfect for quick escapes and memorable journeys.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white p-6 md:p-8 rounded-[32px] md:rounded-[40px] shadow-sm border border-slate-100 space-y-6 md:space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by destination or trek name..." 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Difficulty */}
            <div className="relative">
              <select 
                className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 appearance-none text-sm"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="All">All Difficulties</option>
                {difficulties.slice(1).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Duration */}
            <div className="relative">
              <select 
                className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 appearance-none text-sm"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
              >
                <option value="All">All Durations</option>
                {durations.slice(1).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-50">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Categories:</span>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                    selectedCategories.includes(cat) 
                      ? 'bg-primary text-white shadow-md' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {(selectedCategories.length > 0 || searchTerm || selectedDifficulty !== 'All' || selectedDuration !== 'All') && (
              <button 
                onClick={() => {
                  setSelectedCategories([]);
                  setSearchTerm('');
                  setSelectedDifficulty('All');
                  setSelectedDuration('All');
                  setSearchParams({});
                }}
                className="text-xs font-bold text-red-500 hover:text-red-600 ml-auto pt-2 md:pt-0"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-slate-500 font-medium">
            Showing <span className="text-slate-900 font-bold">{filteredTours.length}</span> adventures
          </p>
        </div>

        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <PackageCard 
                key={tour.id} 
                {...tour} 
                onClick={() => setSelectedTour(tour)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No adventures found</h3>
            <p className="text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>

      {/* Tour Detail Modal */}
      <AnimatePresence>
        {selectedTour && (
          <TourModal 
            tour={selectedTour} 
            onClose={() => setSelectedTour(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
