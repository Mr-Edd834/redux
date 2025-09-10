import React from "react";
import { Provider } from "react-redux";
import { store } from "./Components/Store";
import AddTask from "./Components/AddTask";
import ListTask from "./Components/ListTask";

function App() {
  return (
    // Provider makes the Redux store available to all child components
    <Provider store={store}>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>📝 ToDo App with Redux</h1>

        {/* Component to add new tasks */}
        <AddTask />

        {/* Component to display and filter tasks */}
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
