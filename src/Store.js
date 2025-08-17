import { configureStore, createSlice } from "@reduxjs/toolkit";

// Create a "slice" of our Redux state for tasks
const tasksSlice = createSlice({
  name: "tasks", // name of this slice
  initialState: {
    list: [],     // all tasks will be stored here
    filter: "all" // filter: can be "all", "done", or "not"
  },
  reducers: {
    // Add a new task to the list
    addTask: (state, action) => {
      state.list.push(action.payload); // push new task object into array
    },

    // Toggle (switch) isDone value of a task by id
    toggleTask: (state, action) => {
      const task = state.list.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },

    // Edit a task description by id
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.list.find((t) => t.id === id);
      if (task) task.description = description;
    },

    // Change the filter (all, done, not)
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

// Export actions so components can dispatch them
export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;

// Create store with our slice reducer
export const store = configureStore({
  reducer: {
    tasks: tasksSlice.reducer
  }
});
export default store;
