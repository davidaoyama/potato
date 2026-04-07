export default function Lists() {
  return (
    <div className="p-4 pt-2">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">My Rankings</h1>
        <div className="bg-[#F5F1ED] px-3 py-1 rounded-full text-sm font-bold text-[#A68B70]">
          42 Ranked
        </div>
      </div>

      <div className="space-y-3">
        {/* Rank 1 */}
        <div className="flex items-center p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <div className="w-8 font-black text-gray-300 text-lg">1</div>
          <div className="w-12 h-16 bg-gray-200 rounded-md mx-3"></div>
          <div className="flex-1">
            <h2 className="font-bold text-gray-900">Attack on Titan</h2>
            <p className="text-xs text-gray-500">Shounen • 87 Episodes</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#A68B70] text-white flex items-center justify-center font-bold">
            9.8
          </div>
        </div>

        {/* Rank 2 */}
        <div className="flex items-center p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <div className="w-8 font-black text-gray-300 text-lg">2</div>
          <div className="w-12 h-16 bg-gray-200 rounded-md mx-3"></div>
          <div className="flex-1">
            <h2 className="font-bold text-gray-900">Death Note</h2>
            <p className="text-xs text-gray-500">Psychological • 37 Episodes</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#b59b82] text-white flex items-center justify-center font-bold">
            9.5
          </div>
        </div>
      </div>
    </div>
  );
}