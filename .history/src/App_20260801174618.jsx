import { useState } from "react";
import React {useState} from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('')
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue('')
  }
  const deleteTodo = (id) => {
    setTodos(todos.filter(todos.id !== id))
  }
  
}

export default App;
