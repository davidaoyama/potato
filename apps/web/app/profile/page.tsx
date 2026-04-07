'use client';

import { useState } from 'react';
import { Settings, ChevronLeft } from 'lucide-react';

export default function Profile() {
  const [view, setView] = useState<'profile' | 'rankedLists'>('profile');
  const [rankedTab, setRankedTab] = useState<'anime' | 'episodes'>('anime');

  const getScoreStyle = (score: number) => {
    if (score >= 7.0) return "bg-green-50 text-green-700 border-green-200";
    if (score >= 4.0) return "bg-yellow-50 text-yellow-700 border-yellow-200";
    return "bg-red-50 text-red-700 border-red-200";
  };

  // --- VIEW 1: Main Profile ---
  if (view === 'profile') {
    return (
      <div className="flex flex-col min-h-full bg-gray-50">
        <div className="bg-white px-4 pt-4 pb-5 border-b border-gray-200 shadow-sm z-10">
          <div className="flex justify-end mb-1">
            <Settings className="w-6 h-6 text-gray-400 hover:text-[#A68B70] transition-colors cursor-pointer" />
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="w-20 h-20 bg-[#F5F1ED] border-2 border-white shadow-md rounded-full flex-shrink-0"></div>
            
            <div className="flex space-x-6 text-center flex-1 justify-end pr-2">
              {/* Clickable Ranked Box */}
              <div 
                onClick={() => setView('rankedLists')}
                className="cursor-pointer active:opacity-60 transition-opacity border border-transparent hover:border-gray-200 rounded-lg p-1"
              >
                <p className="text-lg font-black text-[#A68B70]">42</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Ranked</p>
              </div>
              <div className="p-1">
                <p className="text-lg font-black text-[#A68B70]">128</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Followers</p>
              </div>
              <div className="p-1">
                <p className="text-lg font-black text-[#A68B70]">89</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Following</p>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-gray-900 leading-tight">Your Name</h1>
            <p className="text-gray-500 text-sm mb-3 font-medium">@username</p>
            <p className="text-sm text-gray-800 leading-relaxed pr-4">
              Just a potato rating anime. Trying to find the objectively best tournament arc. 🥔✨
            </p>
          </div>
        </div>

        {/* Scrollable Recent Activity Feed */}
        <div className="p-4 space-y-4">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Recent Activity</h3>

          {/* Activity Item (Inline Score) */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#F5F1ED] rounded-full border border-gray-100 flex-shrink-0"></div>
                <div>
                  <p className="text-xs text-gray-500">You ranked <span className="text-[#A68B70] font-bold text-sm">Chainsaw Man</span></p>
                  <p className="text-[10px] text-gray-400 mt-0.5">1 day ago</p>
                </div>
              </div>
              <div className={`inline-flex items-center justify-center px-2 py-0.5 rounded-full font-black text-sm border flex-shrink-0 ml-2 ${getScoreStyle(8.8)}`}>
                8.8
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-14 h-20 bg-gray-200 rounded-lg flex-shrink-0"></div> 
              <p className="text-xs text-gray-600 leading-relaxed self-start">
                "Visually stunning, but I need more character development before giving it a 9."
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 2: Ranked Lists (Anime vs Episodes) ---
  if (view === 'rankedLists') {
    return (
      <div className="bg-gray-50 min-h-full flex flex-col">
        {/* Header */}
        <div className="bg-white px-4 pt-4 pb-2 border-b border-gray-200 z-10 sticky top-0">
          <div className="flex items-center mb-4">
            <button onClick={() => setView('profile')} className="p-1 -ml-1 mr-2 text-[#A68B70]">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h2 className="font-bold text-lg text-gray-900">Your Rankings</h2>
          </div>

          {/* Toggle Anime / Episodes */}
          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => setRankedTab('anime')}
              className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${rankedTab === 'anime' ? 'bg-white shadow-sm text-[#A68B70]' : 'text-gray-500'}`}
            >
              Anime (42)
            </button>
            <button 
              onClick={() => setRankedTab('episodes')}
              className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${rankedTab === 'episodes' ? 'bg-white shadow-sm text-[#A68B70]' : 'text-gray-500'}`}
            >
              Episodes (115)
            </button>
          </div>
        </div>

        {/* List Content */}
        <div className="p-4 flex-1 space-y-3">
          {rankedTab === 'anime' ? (
            <>
              {/* Mock Anime Rank */}
              <div className="flex items-center p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="w-8 font-black text-gray-300 text-lg">1</div>
                <div className="w-12 h-16 bg-gray-200 rounded-md mx-3"></div>
                <div className="flex-1">
                  <h2 className="font-bold text-gray-900">Attack on Titan</h2>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border ${getScoreStyle(9.8)}`}>
                  9.8
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Mock Episode Rank */}
              <div className="flex items-center p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="w-8 font-black text-gray-300 text-lg">1</div>
                <div className="w-16 h-10 bg-gray-200 rounded-md mx-3"></div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-gray-400">Jujutsu Kaisen • S2 E25</p>
                  <h2 className="font-bold text-sm text-gray-900">Hidden Inventory</h2>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border ${getScoreStyle(9.9)}`}>
                  9.9
                </div>
              </div>
              <div className="flex items-center p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="w-8 font-black text-gray-300 text-lg">2</div>
                <div className="w-16 h-10 bg-gray-200 rounded-md mx-3"></div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-gray-400">Demon Slayer • S2 E10</p>
                  <h2 className="font-bold text-sm text-gray-900">Never Give Up</h2>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border ${getScoreStyle(6.5)}`}>
                  6.5
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
}