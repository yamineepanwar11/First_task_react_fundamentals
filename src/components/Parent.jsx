import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => setInputValue(e.target.value);

  const handleUpdateMessage = () => {
    if (inputValue.trim() === "") return; 
    setMessage(inputValue);
    setInputValue("");
  };

  return (
    <div className="max-w-2xl w-full mx-auto mt-16 p-8 bg-white rounded-3xl shadow-2xl transform transition duration-500 hover:scale-105">
      <h1 className="text-4xl font-bold text-gray-900 text-center mb-8 tracking-wide">
        React Fundamentals
      </h1>

      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Type your message..."
        className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-500 text-gray-800 placeholder-gray-400 text-lg transition duration-300"
      />

      <button
        onClick={handleUpdateMessage}
        className="mt-6 w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 text-lg"
      >
        Update Message
      </button>

      <Child message={message} />
    </div>
  );
};

export default Parent;
