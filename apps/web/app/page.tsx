export default function Feed() {
  // Helper to determine score color
  const getScoreStyle = (score: number) => {
    if (score >= 7.0) return "bg-green-50 text-green-700 border-green-200";
    if (score >= 4.0) return "bg-yellow-50 text-yellow-700 border-yellow-200";
    return "bg-red-50 text-red-700 border-red-200";
  };

  return (
    <div className="p-4 space-y-6 pt-2">
      <h1 className="text-xl font-bold mb-4 text-gray-900">Activity</h1>

      {/* Feed Item 1: High Rating (Green) */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#F5F1ED] rounded-full flex-shrink-0"></div>
            <div>
              <p className="font-semibold text-sm text-gray-900 leading-tight">Alex ranked <span className="text-[#A68B70] font-bold">Jujutsu Kaisen</span></p>
              <p className="text-xs text-gray-400 mt-0.5">2 hours ago</p>
            </div>
          </div>
          {/* Inline Score */}
          <div className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full font-black text-sm border flex-shrink-0 ml-2 ${getScoreStyle(8.5)}`}>
            8.5
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="w-16 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div> 
          <p className="text-sm text-gray-600 self-start">"Animation went crazy this episode, but pacing was slightly off."</p>
        </div>
      </div>

      {/* Feed Item 2: Low Rating (Red) */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#F5F1ED] rounded-full flex-shrink-0"></div>
            <div>
              <p className="font-semibold text-sm text-gray-900 leading-tight">Sarah ranked <span className="text-[#A68B70] font-bold">Sword Art Online</span></p>
              <p className="text-xs text-gray-400 mt-0.5">5 hours ago</p>
            </div>
          </div>
          {/* Inline Score */}
          <div className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full font-black text-sm border flex-shrink-0 ml-2 ${getScoreStyle(3.2)}`}>
            3.2
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="w-16 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div> 
          <p className="text-sm text-gray-600 self-start">"I really tried to give this another chance, but the dialogue is just unbearable."</p>
        </div>
      </div>
    </div>
  );
}