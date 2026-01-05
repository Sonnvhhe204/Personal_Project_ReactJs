import React, { useState } from 'react';
import './App.css'; 
import Header from "./component/Header/Header.jsx"; // Import đúng

function App() {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (inputValue === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };  
  return (
    <>
    <Header /> 
    <div className="container">
      <h1 className="title">📝 To-Do List</h1>
      
      <div className="input-group">
        <input 
          type="text" className="input-custom" value={inputValue} onChange={(e) => setInputValue(e.target.value)}
          placeholder="Hôm nay làm gì nhỉ?..."
        />
        <button 
  onClick={handleAdd} 
  disabled={!inputValue} 
  className={inputValue ? "btn-add active" : "btn-add disabled"}
>
  Thêm
</button>
        
      </div>
      <ul className="todo-list">
        {todos.map((job, index) => (
          <li key={index} className="todo-item">
            {`index: ${index}`} | {`Job: ${job}`} 
          </li> 
        ))}
      </ul>
    </div>
    </>
  );  
}



export default App;