import { useState, useEffect } from 'react';
import { Todo } from './types/todo';
import TodoItem from './components/TodoItem';
import { mockTodos } from './data/mockTodos';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    // Dùng mock data, simulate loading 400ms
    const timer = setTimeout(() => {
      setTodos(mockTodos);
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const completedCount = todos.filter(todo => todo.completed).length;
  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const totalPages = Math.ceil(filteredTodos.length / ITEMS_PER_PAGE);
  const paginatedTodos = filteredTodos.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  const progress = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  const handleAdd = (title: string) => {
    if (title.trim() === '') return;
    const newTodo: Todo = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      userId: 1,
    };
    setTodos(prev => [newTodo, ...prev]);
    setNewTodoTitle('');
    setCurrentPage(1);
  };

  const handleDelete = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const handleUpdate = (id: number, newTitle: string) => {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, title: newTitle } : todo)
    );
  };

  const handleToggle = (id: number) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-title">
          <h1>My Tasks</h1>
          <span className="task-count">{completedCount}/{todos.length} done</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Controls */}
      <div className="controls">
        <div className="add-todo">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd(newTodoTitle)}
          />
          <button onClick={() => handleAdd(newTodoTitle)}>+ Add</button>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍  Search tasks..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Todo list */}
      {loading ? (
        <p className="loading">Loading tasks...</p>
      ) : (
        <>
          <div className="todo-grid">
            {paginatedTodos.length === 0 ? (
              <p className="empty-state">No tasks found.</p>
            ) : (
              paginatedTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                  onToggle={handleToggle}
                />
              ))
            )}
          </div>

          <div className="pagination">
            <button
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1}
            >← Prev</button>
            <span>{currentPage} / {totalPages}</span>
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages}
            >Next →</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;