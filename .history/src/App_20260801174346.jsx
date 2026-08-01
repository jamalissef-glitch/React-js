import { useState } from "react";
import React {useState} from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('')
  
  const handleSubmit = (e) => {
    e.preventDefault();
  }
}

export default App;
