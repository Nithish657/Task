function Navbar({ onAdd }) {
  return (
    <>
      <div className="navbar">
        <h2>My Task Board</h2>
        <button onClick={onAdd}>Add Task</button>
      </div>


      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px 60px;
          background-color: #9e9e9eff;
          color: white;
        }

        .navbar h2 {
          margin: 0;
          font-size: 30px;
        }

        .navbar button {
          background-color: white;
          color: #000000ff;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 16px;
        }

        .navbar button:hover {
          background-color: #e6e6e6;
        }
      `}</style>
    </>
  );
}

export default Navbar;
