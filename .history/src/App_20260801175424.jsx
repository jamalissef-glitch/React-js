import React, { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue, completed: false },
    ]);
    setInputValue("");
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter(todos.id !== id));
  };
  return (
    <div>
      <div>
        <div>
          <h1>My Todo List</h1>
          <form onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add new todo....."
              />
              <button
                type="submit"
                className="px-6 py2 bg-purple-500 text-white font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
              ></button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
