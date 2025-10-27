import React from "react";

const App = () => {
  return (
    <div className="bg-gray-500  min-h-[100vh] pt-5">
      {/* App Container */}
      <div className="app-container   flex justify-center items-center max-w-md mx-auto bg-gray-700 p-5 rounded-md shadow-md">
        <form action="">
          <input
            type="text"
            placeholder="Add a new task"
            className="bg-white px-3 py-2 rounded-sm"
          />
        </form>
        <button className="bg-gray-900 text-white py-2 ml-5 px-5 rounded-sm cursor-pointer">
          Add
        </button>
      </div>
    </div>
  );
};

export default App;
