import { Route, Routes } from "react-router";
import ToDoList from "./assets/ToDoList";
import AddTask from "./AddTask";
import EditTask from "./EditTask";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ToDoList />} />
      <Route path="/dodaj" element={<AddTask />} />
      <Route path="/uredi/:id" element={<EditTask />} />
    </Routes>
  );
}

export default App;