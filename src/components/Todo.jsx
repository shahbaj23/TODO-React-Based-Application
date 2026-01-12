import { useEffect, useState } from "react";
import TodoItems from "./TodoItems";

const Categories = ["Work", "Home", "Personal", "Study"];

export default function Todo() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );

  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [category, setCategory] = useState(Categories[0]);
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (!input.trim()) return;

    if (isEditing) {
      const updated = todos.map((item, i) =>
        i === editIndex ? { ...item, text: input, category } : item
      );
      setTodos(updated);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setTodos([
        ...todos,
        { text: input, category, completed: false },
      ]);
    }

    setInput("");
  };

  const startEdit = (index) => {
    const todo = todos[index];
    setInput(todo.text);
    setCategory(todo.category);
    setIsEditing(true);
    setEditIndex(index);
  };

  const toggleComplete = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos =
    filterCategory === "All"
      ? todos
      : todos.filter((todo) => todo.category === filterCategory);

  const pendingTodos = filteredTodos.filter((t) => !t.completed);
  const doneTodos = filteredTodos.filter((t) => t.completed);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100">
      <div className="sw-[90%] sm:w-[400px] bg-white rounded-[10px] shadow-lg p-4">
        <h1 className="text-center text-[30px] font-bold ">TO DO List</h1>
        <hr />

        <div className="my-4 flex justify-center">
          <input
            className="border outline-none w-[250px] px-2 py-1 rounded"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add new todo..."
          />

          <select value={category} onChange={(e)=> setCategory(e.target.value)} className="border ml-2 rounded">
            {Categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            onClick={handleAdd}
            className="border bg-blue-500 text-white px-3 py-1 ml-2 rounded hover:bg-blue-600"
          >
            {!isEditing ? "Add" : "Save"}
          </button>
        </div>

        <div className="flex justify-between items-center mb-3">
          <select
            value={filterCategory}
            onChange={(e)=> setFilterCategory(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="All">All</option>
            {Categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <div className="text-sm text-gray-600">
            Total: {filteredTodos.length} • Pending: {pendingTodos.length} • Done: {doneTodos.length}
          </div>
        </div>

        <h1 className="font-bold">Pending</h1>
        {pendingTodos.length === 0 && (
          <div className="text-sm text-gray-500 mb-2">No pending tasks</div>
        )}
        {pendingTodos.map((todo, index) => (
          <TodoItems
            key={index}
            index={todos.indexOf(todo)}
            todo={todo}
            toggleComplete={toggleComplete}
            handleEdit={startEdit}
            setTodos={setTodos}
          />
        ))}

        <hr className="my-3" />

        <h1 className="font-bold">Completed</h1>
        {doneTodos.length === 0 && (
          <div className="text-sm text-gray-500 mb-2">No completed tasks</div>
        )}
        {doneTodos.map((todo, index) => (
          <TodoItems
            key={index}
            index={todos.indexOf(todo)}
            todo={todo}
            toggleComplete={toggleComplete}
            handleEdit={startEdit}
            setTodos={setTodos}
          />
        ))}
      </div>
    </div>
  );
}
