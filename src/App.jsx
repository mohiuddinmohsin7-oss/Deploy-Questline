import { useEffect, useState } from 'react';
import TaskInput from './components/TaskInput';
import TaskItem from './components/x';
import Stats from './components/Stats'
function App() {
  // 1. Initial State (Load from LocalStorage)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("my_tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
const [view, setView] = useState("missions"); // "missions" default rahega
  // 2. DAY 4: The "World Quest" (API Fetch)
  // This runs only once on startup.
  useEffect(() => {
    if (tasks.length === 0) {
      fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(res => res.json())
        .then(data => {
          const apiTask = { 
            id: Date.now(), 
            text: data.title +"internet", 
            completed: false 
          };
          setTasks([apiTask]);
        })
        .catch(() => console.log("Offline: Using local state only."));
    }
  }, []);

  // 3. Persistence (Save to LocalStorage)
  useEffect(() => {
    localStorage.setItem("my_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // 4. DAY 5: THE MAGIC LINE (Derived State)
  // We calculate this every time 'tasks' or 'searchTerm' changes.
  const tasksToShow = tasks.filter(t => 
    t.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Handlers ---
  const addTask = (newText) => { 
    if (newText.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newText, completed: false }]);
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const clearTasks = () => {
    if (window.confirm("Delete everything?")) setTasks([]);
  };
const completedMissions = tasks.filter(t => t.completed).length;
  return (
    <div className='bg-gray-900 min-h-screen flex items-center justify-center p-4'>
      <div className='bg-white p-6 rounded-lg shadow-xl w-96'>
        <h1 className="text-2xl font-bold mb-2">My Tasks</h1>
        <h2>Missions Accomplished: {completedMissions}</h2>
        <div className="flex gap-4 mb-4">
  <button onClick={() => setView("missions")}>Missions</button>
  <button onClick={() => setView("stats")}>Stats</button>
</div>{view === "missions" ? (
  <div>
  <input 
           type="text"
           placeholder="Search missions..." 
           className="w-full p-2 mb-4 border border-gray-200 rounded-lg italic text-sm focus:ring-2 focus:ring-blue-400 outline-none"
           value={searchTerm}
           onChange={(e) => setSearchTerm(e.target.value)} 
        />

        <p className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 mb-4 rounded-full w-fit">
          {tasksToShow.filter(t => !t.completed).length} tasks remaining
        </p>
         <TaskInput onAdd={addTask} />

        <ul className="space-y-2 mt-4">
          {tasksToShow.length === 0 ? (
            <p className="text-center text-gray-400 py-4 italic text-sm">No tasks found.</p>
          ) : (
            tasksToShow.map((task) => (
              <TaskItem 
                key={task.id} 
                taskk={task} 
                onDelete={() => deleteTask(task.id)} 
                onComplete={() => toggleComplete(task.id)}
              />
            ))
          )}
        </ul>

        {tasks.length > 0 && (
          <button 
            onClick={clearTasks}
            className="mt-6 w-full py-2 text-xs font-bold text-red-500 border border-red-100 rounded-lg hover:bg-red-50 transition-all"
          >
            CLEAR ALL MISSIONS
          </button>
        )}
</div>
  /* Aapka purana TaskInput aur TaskList wala saara code yahan aayega */
) : (
  /* Naya Stats UI yahan aayega */
 <Stats 
    totalCompleted={tasks.filter(t => t.completed).length} 
    totalTasks={tasks.length} 
  />
)}

        {/* Day 5: Search Input */}
        
       
      </div>
    </div>
  );
}

export default App;