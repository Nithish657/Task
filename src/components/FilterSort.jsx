function FilterSort({ setFilters }) {
  function change(e) {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  return (
    <>
      <div className="filters">
        <select name="priority" onChange={change}>
          <option value="">All Priority</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select name="status" onChange={change}>
          <option value="">All Status</option>
          <option>To-Do</option>
          <option>In-Progress</option>
          <option>Completed</option>
        </select>

        <select name="sortBy" onChange={change}>
          <option value="">No Sort</option>
          <option value="oldest">Oldest</option>
          <option value="newest">Newest</option>
          <option value="due">Due Date</option>
        </select>
      </div>


      <style>{`
        .filters {
          display: flex;
          gap: 10px;
          padding: 10px 16px;
          margin-bottom: 12px;
        }

        .filters select {
          padding: 6px 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}

export default FilterSort;
