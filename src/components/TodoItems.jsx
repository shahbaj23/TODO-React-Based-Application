import React from "react";

export default function TodoItems({ todo, index, setTodos, toggleComplete, handleEdit }) {

  const handleDelete = () => {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <li className="border flex justify-between items-center p-2 rounded mb-1">
      <span
        onClick={() => toggleComplete(index)}
        className={`cursor-pointer ${todo.completed ? "line-through opacity-60" : ""}`}
      >
        {todo.text} <span className="text-xs text-gray-500 ml-1">({todo.category})</span>
      </span>

      <div className="flex gap-2">
        <button className="bg-blue-600 text-white text-[13px] px-2 rounded" onClick={() => handleEdit(index)}>Edit</button>
        <button className="bg-red-600 text-white text-[13px] px-2 rounded" onClick={handleDelete}>Del</button>
      </div>
    </li>
  );
}
