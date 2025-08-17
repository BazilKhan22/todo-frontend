import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // API base URL (uses environment variable for deployment)
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/todos`);
        setTodos(response.data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchTodos();
  }, [API_URL]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = newTodo.trim();
    if (!text) return;

    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/api/todos`, { text });
      setTodos([...todos, response.data]);
      setNewTodo('');
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo App</h1>
        
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add new todo"
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add'}
          </button>
        </form>

        <ul>
          {todos.map(todo => (
            <li key={todo._id}>{todo.text}</li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;