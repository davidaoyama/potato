'use client';

import { useState } from 'react';
import { Search as SearchIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export default function SearchPage() {
  const [activeTab, setActiveTab] = useState<'anime' | 'members'>('anime');
  const [view, setView] = useState<'search' | 'anime' | 'episode'>('search');

  // --- VIEW 1: Main Search & Toggle ---
  if (view === 'search') {
    return (
      <div className="p-4 pt-2">
        {/* Toggle Anime / Members */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          <button 
            onClick={() => setActiveTab('anime')}
            className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'anime' ? 'bg-white shadow-sm text-[#A68B70]' : 'text-gray-500'}`}
          >
            Anime
          </button>
          <button 
            onClick={() => setActiveTab('members')}
            className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'members' ? 'bg-white shadow-sm text-[#A68B70]' : 'text-gray-500'}`}
          >
            Members
          </button>
        </div>

        {/* Search Bar */}
        <div className="w-full relative mb-6">
          <SearchIcon className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder={`Search ${activeTab}...`} 
            className="w-full bg-gray-100 text-gray-900 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#A68B70] transition-all font-medium"
          />
        </div>

        {/* Mock Search Result (Clickable to next view) */}
        {activeTab === 'anime' && (
          <div 
            onClick={() => setView('anime')}
            className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-2xl shadow-sm cursor-pointer active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-16 bg-gray-200 rounded-md"></div>
              <div>
                <h3 className="font-bold text-gray-900">Jujutsu Kaisen</h3>
                <p className="text-xs text-gray-500">2 Seasons • 47 Episodes</p>
              </div>
            </div>
            <ChevronRight className="text-gray-400" />
          </div>
        )}
      </div>
    );
  }

  // --- VIEW 2: Anime Detail (Seasons/Episodes) ---
  if (view === 'anime') {
    return (
      <div className="bg-gray-50 min-h-full">
        {/* Header */}
        <div className="flex items-center p-4 bg-white border-b border-gray-100">
          <button onClick={() => setView('search')} className="p-2 -ml-2 text-[#A68B70]">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="font-bold text-lg ml-2">Jujutsu Kaisen</h2>
        </div>

        {/* Mock Episode List */}
        <div className="p-4">
          <h3 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-3">Season 2</h3>
          <div 
            onClick={() => setView('episode')}
            className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm mb-3 cursor-pointer active:bg-gray-50"
          >
            <div>
              <p className="text-xs font-bold text-[#A68B70] mb-1">Episode 25</p>
              <h4 className="font-bold text-gray-900">Hidden Inventory</h4>
            </div>
            <ChevronRight className="text-gray-400" />
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 3: Episode Detail & Log ---
  if (view === 'episode') {
    return (
      <div className="flex flex-col min-h-full">
        {/* Header */}
        <div className="flex items-center p-4 border-b border-gray-100">
          <button onClick={() => setView('anime')} className="p-2 -ml-2 text-[#A68B70]">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="ml-2">
            <p className="text-xs font-bold text-gray-400">Jujutsu Kaisen • S2 E25</p>
            <h2 className="font-bold text-lg">Hidden Inventory</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1">
          <div className="w-full h-48 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-gray-400 font-medium">
            Thumbnail Placeholder
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-8">
            Gojo and Geto are assigned a mission to escort the Star Plasma Vessel to Master Tengen. However, curse users are targeting her life.
          </p>

          {/* Log Button */}
          <button className="w-full py-4 bg-[#A68B70] text-white rounded-2xl font-bold text-lg shadow-md active:scale-95 transition-transform">
            Log this Episode
          </button>
        </div>
      </div>
    );
  }
}