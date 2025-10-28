import React from "react";
const Items = ({ data, deleteTodos, id, priority }) => {
  return (
    <div className="flex justify-around items-center w-full bg-gray-800 p-2 rounded-md text-white mt-5">
      <span>{data}</span>
      {priority === "High" ? (
        <span className="bg-red-400 px-3 py-1 rounded-sm ml-10">High</span>
      ) : "Medium" ? (
        <span className="bg-yellow-400 px-3 py-1 rounded-sm ml-10">Medium</span>
      ) : (
        <span className="bg-green-400 px-3 py-1 rounded-sm ml-10">Low</span>
      )}
      <button
        className="bg-red-500 px-3 py-1 rounded-sm ml-10 cursor-pointer"
        onClick={() => deleteTodos(id)}
      >
        Delete
      </button>
    </div>
  );
};
export default Items;
