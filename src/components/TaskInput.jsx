import { useRef } from 'react';

// We receive the "props" object here
function TaskInput(props) {
  const inputRef = useRef(null);

  const handleButtonClick = () => {
    const text = inputRef.current.value;
    
    if (text !== "") {
      // We call the function that the BOSS (App.jsx) gave us
      props.onAdd(text); 
      inputRef.current.value = ""; // Clear the box
    }
  };

  return (
    <div className="flex gap-2 mb-4">
      <input 
        ref={inputRef}
        type="text" 
        className="border-2 border-gray-300 p-2 rounded-lg w-full" 
        placeholder="New task..."
      />
      <button 
        onClick={handleButtonClick}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg "
      >
        Add
      </button>
    </div>
  );
}

export default TaskInput; // This allows App.jsx to see this file