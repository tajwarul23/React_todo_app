import React, { useEffect, useState } from "react";
import Items from "./Items";

const App = () => {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("High");
  const [task, setTask] = useState(
    JSON.parse(localStorage.getItem("task")) || []
  );

  const handleChange = (e) => {
    setInput(e.target.value);
  };
  const handlePriority = (e) => {
    setPriority(e.target.value);
    console.log(e.target.value);
  };
  const addTask = (e) => {
    e.preventDefault();
    if (input.trim() === "") {
      alert("Input can't be empty!");
      return;
    }
    const newTask = { id: Date.now(), name: input, p: priority };
    
    setTask([...task, newTask]);
    setInput("");
  };
  useEffect(() => {
    localStorage.setItem("task", JSON.stringify(task));
  }, [task]);

  const deleteTodos = (id) => {
    setTask(task.filter((t) => t.id !== id));
  };

  return (
    <>
      <div className="bg-gray-500 flex flex-col items-center   min-h-[100vh] min-w-[100vw] pt-5">
        {/* App Container */}
        <div className="app-container flex-col flex justify-center items-center max-w-fit  bg-gray-700 p-5 rounded-md shadow-md">
          <form onSubmit={addTask}>
            <input
              onChange={handleChange}
              type="text"
              placeholder="Add a new task"
              value={input}
              className="bg-white px-3 py-2 rounded-sm"
            />
            <label className="bg-gray-500 ml-2 p-2">Choose a car:</label>

            <select
              id="cars"
              className="bg-white ml-2 p-2"
              onChange={handlePriority}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button className="bg-gray-900 text-white py-2 ml-5 px-5 rounded-sm cursor-pointer font-semibold">
              Add
            </button>
          </form>
          <ul>
            {task.map((t) => (
              <Items
                key={t.id}
                data={t.name}
                id={t.id}
                priority={t.p}
                deleteTodos={deleteTodos}
              />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};
export default App;
