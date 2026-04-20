// We "destructure" the prop name inside the curly braces
function TaskItem({ taskk,onDelete,onComplete}) {  
    return (
        <li className={`p-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:bg-blue-50 hover:border-blue-200 transition-all flex items-center gap-2 flex justify-between items-center ${
            taskk.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
        }`}>     <span className="text-blue-500 font-bold">✓</span>
            <span className={`font-medium ${taskk.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{taskk.text}</span>
            <button className=" px-3 py-1 rounded-md text-red-500 border border-gray-300 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-2000 font-bold"onClick={()=>onDelete()}>X</button>
            <button className=" px-3 py-1 rounded-md text-red-500 border border-gray-300 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-2000 font-bold"onClick={()=>onComplete()}>{taskk.completed ? 'Undo' : 'Done'}</button>
        </li>
        
        
         
    );
}

export default TaskItem;