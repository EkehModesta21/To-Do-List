import React, { useState } from "react";
import add from "./assets/add.svg";
import cancel from "./assets/cancel.svg";

const Component = () => {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Task 1", isCompleted: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks((prev) => [
      ...prev,
      { id: tasks.length + 1, name: newTask, isCompleted: false },
    ]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    const updatedList = tasks.filter((task) => task.id !== id);
    setTasks(updatedList);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((i) => (i.id == id ? { ...i, isCompleted: !i.isCompleted } : i))
    );
  };

  return (
    <div className="flex flex-col gap-8 w-120 min-w-80 mx-auto mt-20 p-8 shadow-lg rounded-2xl">
      {/* The header */}
      <h1 className="font-bold text-2xl">To Do</h1>

      {/* The input */}
      <div className="flex gap-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border-b-2 border-solid border-gray-200 h-12 px-4 w-full "
          placeholder="Add new task"
        />
        <button
          onClick={addTask}
          className="bg-black p-3 rounded-xl hover:bg-gray-800 hover:"
        >
          <img src={add} alt="" />
        </button>
      </div>

      {/* The task lists */}
      <ol className="flex flex-col gap-3">
        {tasks.map((e) => (
          <li className="flex gap-3">
            <input
              type="checkbox"
              className="w-5"
              checked={e.isCompleted}
              onChange={() => toggleTask(e.id)}
            />
            <span id="listText" className="flex-1">
              {e.isCompleted ? <s>{e.name}</s> : e.name}
            </span>
            <button onClick={() => deleteTask(e.id)}>
              <img src={cancel} alt="" className="w-5" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Component;
