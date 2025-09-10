import React, { useState } from "react";
import { useDispatch } from "react-redux";
// ✅ import directly from store.js
import { addTask } from "../Store";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description.trim()) return;
    dispatch(
      addTask({
        id: Date.now(),
        description,
        isDone: false,
      })
    );
    setDescription("");
  };

  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Add
      </button>
    </div>
  );
}

export default AddTask;
