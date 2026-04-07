export default function Leaderboard() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-extrabold mb-2 text-gray-900">Top Members</h1>
      <p className="text-sm text-gray-500 mb-6">Users with the most highly curated potato lists.</p>

      {/* Tabs */}
      <div className="flex space-x-2 mb-6 bg-gray-100 p-1 rounded-xl">
        <button className="flex-1 bg-white shadow-sm py-2 rounded-lg font-bold text-sm text-[#A68B70]">Global</button>
        <button className="flex-1 py-2 rounded-lg font-semibold text-sm text-gray-500">Following</button>
      </div>

      {/* User Leaderboard Item 1 */}
      <div className="flex items-center space-x-4 mb-4 p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
        <div className="text-xl font-black text-gray-300 w-6 text-center">1</div>
        <div className="w-12 h-12 bg-[#F5F1ED] rounded-full flex-shrink-0"></div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 leading-tight">Alex Chen</h3>
          <p className="text-xs text-gray-400 mt-1">@alexc • 1,204 Logs</p>
        </div>
      </div>

      {/* User Leaderboard Item 2 */}
      <div className="flex items-center space-x-4 mb-4 p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
        <div className="text-xl font-black text-gray-300 w-6 text-center">2</div>
        <div className="w-12 h-12 bg-[#F5F1ED] rounded-full flex-shrink-0"></div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 leading-tight">Sarah J.</h3>
          <p className="text-xs text-gray-400 mt-1">@sarahwatch • 940 Logs</p>
        </div>
      </div>
    </div>
  );
}