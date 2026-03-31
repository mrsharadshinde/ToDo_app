import { useState, useEffect } from 'react';
import api from './services/api';

function App() {
  const [todos, setTodos] = useState([]);

  // States for Creating
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');

  // States for Updating (Editing)
  const [editingId, setEditingId] = useState(null);
  const [editTaskName, setEditTaskName] = useState('');
  const [editTaskDesc, setEditTaskDesc] = useState('');

  // State for Viewing (Toggling description)
  const [viewingId, setViewingId] = useState(null);

  // 1. Fetch Todos
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await api.get('/todos');
      setTodos(response.data.Todos);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // 2. Create Todo
  const handleCreateTodo = async (e) => {
    e.preventDefault();
    try {
      await api.post('/todos', { name: newTaskName, description: newTaskDesc });
      setNewTaskName('');
      setNewTaskDesc('');
      fetchTodos();
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  // 3. Delete Todo
  const handleDeleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos(); // Refresh the list after deleting
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // 4. Start Editing (Populate the input fields with existing data)
  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditTaskName(todo.name);
    setEditTaskDesc(todo.description);
  };

  // 5. Save Update
  const handleUpdateTodo = async (id) => {
    try {
      await api.put(`/todos/${id}`, { name: editTaskName, description: editTaskDesc });
      setEditingId(null); // Exit edit mode
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // --- STYLES ---
  const styles = {
    container: { maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif', color: '#fff' },
    form: { display: 'flex', gap: '10px', marginBottom: '30px', justifyContent: 'center' },
    input: { padding: '10px', backgroundColor: '#222', color: '#fff', border: '1px solid #444', borderRadius: '4px', flex: 1 },
    btnPrimary: { padding: '10px 20px', backgroundColor: '#fff', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
    card: { border: '1px solid #444', borderRadius: '8px', padding: '15px', marginBottom: '15px', backgroundColor: '#1e1e1e' },
    btnGroup: { display: 'flex', gap: '10px', marginTop: '15px' },
    btnView: { padding: '5px 15px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    btnEdit: { padding: '5px 15px', backgroundColor: '#eab308', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    btnDelete: { padding: '5px 15px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    btnSave: { padding: '5px 15px', backgroundColor: '#22c55e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    btnCancel: { padding: '5px 15px', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>My Professional To-Do List</h1>

      {/* ADD TASK FORM */}
      <form onSubmit={handleCreateTodo} style={styles.form}>
        <input style={styles.input} type="text" placeholder="Task Name" value={newTaskName} onChange={(e) => setNewTaskName(e.target.value)} required />
        <input style={{...styles.input, flex: 2}} type="text" placeholder="Description" value={newTaskDesc} onChange={(e) => setNewTaskDesc(e.target.value)} required />
        <button type="submit" style={styles.btnPrimary}>Add Task</button>
      </form>

      {/* TASK LIST */}
      <div>
        {todos.map((todo) => (
          <div key={todo.id} style={styles.card}>

            {/* IF IN EDIT MODE */}
            {editingId === todo.id ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input style={styles.input} value={editTaskName} onChange={(e) => setEditTaskName(e.target.value)} />
                <textarea style={{...styles.input, height: '60px'}} value={editTaskDesc} onChange={(e) => setEditTaskDesc(e.target.value)} />
                <div style={styles.btnGroup}>
                  <button onClick={() => handleUpdateTodo(todo.id)} style={styles.btnSave}>Save</button>
                  <button onClick={() => setEditingId(null)} style={styles.btnCancel}>Cancel</button>
                </div>
              </div>
            ) : (
            /* IF IN NORMAL VIEW MODE */
              <>
                <h3 style={{ margin: '0 0 10px 0' }}>{todo.name}</h3>

                {/* Only show description if this specific task is being viewed */}
                {viewingId === todo.id && (
                  <p style={{ color: '#aaa', margin: '0 0 15px 0' }}>{todo.description}</p>
                )}

                <div style={styles.btnGroup}>
                  <button
                    onClick={() => setViewingId(viewingId === todo.id ? null : todo.id)}
                    style={styles.btnView}
                  >
                    {viewingId === todo.id ? 'Hide' : 'View'}
                  </button>
                  <button onClick={() => startEditing(todo)} style={styles.btnEdit}>Edit</button>
                  <button onClick={() => handleDeleteTodo(todo.id)} style={styles.btnDelete}>Delete</button>
                </div>
              </>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;