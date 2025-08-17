import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../Store";

function Task({ task }) {
  const dispatch = useDispatch();

  // Local state for editing
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  // Function to handle edit/save
  const handleEdit = () => {
    if (isEditing && newDesc.trim() !== "") {
      // Dispatch editTask action
      dispatch(editTask({ id: task.id, description: newDesc }));
    }
    // Toggle editing mode
    setIsEditing(!isEditing);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        border: "1px solid #ccc",
        padding: "10px",
        margin: "5px auto",
        width: "60%"
      }}
    >
      {/* If editing → show input, else show text */}
      {isEditing ? (
        <input
          type="text"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      ) : (
        <span
          style={{
            textDecoration: task.isDone ? "line-through" : "none", // strike if done
            cursor: "pointer"
          }}
          onClick={() => dispatch(toggleTask(task.id))} // toggle done on click
        >
          {task.description}
        </span>
      )}

      {/* Button to edit or save */}
      <button onClick={handleEdit} style={{ marginLeft: "10px" }}>
        {isEditing ? "Save" : "Edit"}
      </button>
    </div>
  );
}

export default Task;
