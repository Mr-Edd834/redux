import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../Store";

function ListTask() {
  // Get tasks and filter from Redux store
  const { list, filter } = useSelector((state) => state.tasks);

  // Get dispatch to send filter changes
  const dispatch = useDispatch();

  // Apply filtering logic
  const filteredList = list.filter((task) => {
    if (filter === "done") return task.isDone;   // only done tasks
    if (filter === "not") return !task.isDone;  // only not done tasks
    return true;                                // all tasks
  });

  return (
    <div>
      {/* Filter buttons */}
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))} style={{ marginLeft: "5px" }}>
          Done
        </button>
        <button onClick={() => dispatch(setFilter("not"))} style={{ marginLeft: "5px" }}>
          Not Done
        </button>
      </div>

      {/* Render tasks */}
      {filteredList.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
