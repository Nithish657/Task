function TaskCard({ task, setActiveTask, setShowModal, setTasks }) {

  function startDrag(e) {
    e.dataTransfer.setData("id", task.id);
  }

  function deleteTask(e) {
    e.stopPropagation();
    if (window.confirm("Delete this task?")) {
      setTasks(prev => prev.filter(t => t.id !== task.id));
    }
  }

  return (
    <>
      <div
        className="task-card"
        draggable
        onDragStart={startDrag}
        onClick={() => { setActiveTask(task); setShowModal(true); }}
      >
        <h4>{task.title}</h4>
        <p>{task.description}</p>
        <small>{task.priority}</small><br />
        <small>Due: {task.dueDate}</small>

        <button onClick={deleteTask}>Delete</button>
      </div>

      <style>{`
        .task-card {
          background-color: #3856dbff;
          padding: 10px;
          margin-bottom: 10px;
          border-radius: 6px;
          box-shadow: 0 2px 5px rgba(255, 255, 255, 1);
          cursor: pointer;
        }

        .task-card h4 {
          margin: 0 0 6px 0;
          font-size: 16px;
        }

        .task-card p {
          margin: 0 0 6px 0;
          font-size: 14px;
        }

        .task-card small {
          color: #ffffffff;
        }

        .task-card button {
          margin-top: 8px;
          background-color: #dc3545;
          color: white;
          border: none;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 13px;
        }

        .task-card button:hover {
          background-color: #c82333;
        }
      `}</style>
    </>
  );
}

export default TaskCard;
