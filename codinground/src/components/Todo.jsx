import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [isEdit, setIsEdit] = useState(null);
  const [editText, setEditText] = useState("");
  const addTask = () => {
    const newTodos = {
      text: task,
      id: Date.now(),
    };
    setTodos([...todos, newTodos]);
    setTask("");
  };
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };
  const startEdit = (todo) => {
    setIsEdit(todo.id);
    setEditText(todo.text);
  };
  const saveEdit = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, text: editText } : todo
    );
    setTodos(updatedTodos);
    setIsEdit(null);
    setEditText("");
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {isEdit === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(todo.id)}>Save</button>
                <button onClick={() => setIsEdit(null)}>Cancel</button>
              </>
            ) : (
              <>
                {todo.text}
                <button onClick={() => startEdit(todo)}>Edit</button>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
