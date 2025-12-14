import { useEffect, useState } from "react";

function TaskModal({ task, setTasks, close }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Low");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("To-Do");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDesc(task.description);
      setPriority(task.priority);
      setDate(task.dueDate);
      setStatus(task.status);
    } else {
      setDate(new Date().toISOString().split("T")[0]);
    }
  }, [task]);

  function saveTask() {
    if (!title) return alert("Title required");

    if (task) {
      setTasks(prev =>
        prev.map(t =>
          t.id === task.id
            ? { ...t, title, description: desc, priority, dueDate: date, status }
            : t
        )
      );
    } else {
      setTasks(prev => [
        ...prev,
        {
          id: Date.now(),
          title,
          description: desc,
          priority,
          status,
          dueDate: date,
          createdAt: new Date().toISOString()
        }
      ]);
    }
    close();
  }

  return (
    <>
      <div className="modal-bg">
        <div className="modal">
          <h3>{task ? "Edit Task" : "Add Task"}</h3>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" />
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option>To-Do</option>
            <option>In-Progress</option>
            <option>Completed</option>
          </select>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          <button onClick={saveTask}>Save</button>
          <button onClick={close} className="cancel">Cancel</button>
        </div>
      </div>

      <style>{`
        .modal-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }

        .modal {
          background: white;
          padding: 20px;
          border-radius: 8px;
          width: 300px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .modal h3 {
          margin: 0;
          text-align: center;
        }

        .modal input,
        .modal textarea,
        .modal select {
          width: 100%;
          padding: 6px 8px;
          border-radius: 4px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .modal textarea {
          resize: vertical;
          min-height: 60px;
        }

        .modal button {
          padding: 6px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
        }

        .modal button:not(.cancel) {
          background-color: #007bff;
          color: white;
        }

        .modal button.cancel {
          background-color: #6c757d;
          color: white;
        }

        .modal button:hover {
          opacity: 0.9;
        }
      `}</style>
    </>
  );
}

export default TaskModal;
