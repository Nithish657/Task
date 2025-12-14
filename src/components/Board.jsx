import TaskCard from "./TaskCard";

function Board({ title, tasks, setTasks, setActiveTask, setShowModal }) {

  function allowDrop(e) {
    e.preventDefault();
  }

  function onDrop(e) {
    const id = Number(e.dataTransfer.getData("id"));
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, status: title } : t
      )
    );
  }

  return (
    <>
      <div className="board" onDragOver={allowDrop} onDrop={onDrop}>
        <h3>{title}</h3>

        {tasks
          .filter(t => t.status === title)
          .map(task => (
            <TaskCard
              key={task.id}
              task={task}
              setActiveTask={setActiveTask}
              setShowModal={setShowModal}
              setTasks={setTasks}
            />
          ))}
      </div>


      <style>{`
        .board {
          background-color: #b6b6b6ff;
          padding: 30px;
          border-radius: 10px;
          width: 400px;
          min-height: 400px;
        }

        .board h3 {
          text-align: center;
          margin-bottom: 10px;
          font-size: 20px;
        }
      `}</style>
    </>
  );
}

export default Board;