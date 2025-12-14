import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Board from "./components/Board";
import TaskModal from "./components/TaskModal";
import FilterSort from "./components/FilterSort";

function App() {
  const [tasks, setTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("tasks");

    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      fetch("/tasks.json")
        .then(res => res.json())
        .then(data => setTasks(data))
        .catch(() => setTasks([]));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <>
      <Navbar onAdd={() => { setActiveTask(null); setShowModal(true); }} />
      <FilterSort setFilters={setFilters} />

      <div className="boards">
        {["To-Do", "In-Progress", "Completed"].map(col => (
          <Board
            key={col}
            title={col}
            tasks={tasks}
            setTasks={setTasks}
            setActiveTask={setActiveTask}
            setShowModal={setShowModal}
          />
        ))}
      </div>

      {showModal && (
        <TaskModal
          task={activeTask}
          setTasks={setTasks}
          close={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default App;
