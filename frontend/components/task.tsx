"use client"
import { useState } from "react";
import { IoMdClose } from "react-icons/io";


const Task = ({ text = "Task" }) => {
  const [completed, setCompleted] = useState(false);

  return (
    <div
      className={`flex items-center justify-between w-full border-2 rounded-lg p-3 shadow-md
        ${completed ? "bg-green-100 text-green-800 line-through" : "bg-yellow-100 text-yellow-800"}
        border-yellow-400`}
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => setCompleted(!completed)}
          className="w-5 h-5 accent-green-400"
        />
        <span>{text}</span>
      </div>

      <button
        className="text-red-500 cursor-pointer hover:text-red-700 text-xl cursor-point"
      >
        <IoMdClose />
      </button>
    </div>
  );
};

export default Task;
