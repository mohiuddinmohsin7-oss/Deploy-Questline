function Stats({ totalCompleted, totalTasks }) {
  // Logic: Calculate percentage for that "Gaming in Education" feel
  const percentage = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;

  return (
    <div className="text-center py-6 animate-fade-in">
      <h2 className="text-xl font-bold text-gray-700 mb-2">Mission Report</h2>
      <div className="text-5xl font-black text-blue-600 my-4">{totalCompleted}</div>
      <p className="text-gray-500 mb-6 font-medium">Missions Accomplished</p>
      
      {/* Visual Progress Bar */}
      <div className="relative pt-1">
        <div className="flex mb-2 items-center justify-between">
          <div>
            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
              Task Completion
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold inline-block text-blue-600">
              {percentage}%
            </span>
          </div>
        </div>
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
          <div className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600 transition-all duration-700"

            style={{ width: `${percentage}%` }}
            
          ></div>
        </div>
      </div>
      
      {/* Level Logic (AI/Gaming Interest) */}
      <p className="text-sm text-gray-400 italic mt-4">
        {percentage === 100 ? "🏆 Grandmaster Status Reached!" : "Keep grinding to level up!"}
      </p>
    </div>
  );
}

export default Stats;