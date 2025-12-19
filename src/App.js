import React, { useState, useEffect } from 'react';
import './App.css'; 
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("localtask");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [priority, setPriority] = useState("Normal"); 

  useEffect(() => {
    localStorage.setItem("localtask", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddOrUpdate = () => {
    if (!inputValue.trim()) {
      alert("Please enter text!");
      return;
    }

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].task_name = inputValue;
      updatedTasks[editIndex].priority = priority;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      const newTask = { 
        task_name: inputValue, 
        completeStatus: false,
        priority: priority
      };
      setTasks([...tasks, newTask]);
    }
    setInputValue("");
    setPriority("Normal");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    if (editIndex === index) {
      setEditIndex(null);
      setInputValue("");
    }
  };

  const deleteAll = () => {
    setTasks([]);
    setEditIndex(null);
    setInputValue("");
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completeStatus = !updatedTasks[index].completeStatus;
    setTasks(updatedTasks);
  };

  const startEdit = (index) => {
    setInputValue(tasks[index].task_name);
    setPriority(tasks[index].priority || "Normal");
    setEditIndex(index);
  };

  const filteredTasks = tasks.filter(task => 
    task.task_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getBadgeColor = (p) => {
    if (p === "High") return "badge bg-danger";
    if (p === "Normal") return "badge bg-primary";
    if (p === "Low") return "badge bg-success";
    return "badge bg-secondary";
  };

  return (
    <div className="App">
      <header className="mb-3" style={{ backgroundColor: "#f4978e" }}>
        <div className="container">
          <nav className="navbar justify-content-between">
            <span className="navbar-brand" style={{ fontFamily: 'Times New Roman', fontSize: 'xx-large', color: 'white' }}>
              Todo List
            </span>
            <form className="form-inline my-2 my-lg-0" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control mr-sm-2"
                type="search"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </nav>
        </div>
      </header>

      <section className="todo-outer">
        <div className="container">
          <div className="row justify-content-md-center">
            <div className="col-sm-12 col-md-8">
              <h1 className="text-center my_style" style={{ fontSize: '60px' }}>
                <b>Todo List</b>
              </h1>

              <div className="todo-inner">
              
                <div className="row mb-3">
                  <div className="col-md-5 col-12 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your task"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                    />
                  </div>
                  <div className="col-md-3 col-12 mb-2">
                    <select 
                      className="form-select"
                      value={priority} 
                      onChange={(e) => setPriority(e.target.value)}
                    >
                      <option value="High">High</option>
                      <option value="Normal">Normal</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="col-md-4 col-12 d-flex">
                    <button 
                      type="button" 
                      className={`btn ${editIndex !== null ? 'btn-warning' : 'btn-success'} me-2 flex-grow-1`}
                      onClick={handleAddOrUpdate}
                    >
                      {editIndex !== null ? "Update" : "Add"}
                    </button>
                    <button type="button" className="btn btn-danger flex-grow-1" onClick={deleteAll}>
                      Delete All
                    </button>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="table table-striped mt-3 mb-0">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th style={{ minWidth: "150px" }}>Task Name</th>
                        <th>Priority</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTasks.length > 0 ? (
                        filteredTasks.map((item, index) => (
                          <tr key={index} className="align-middle">
                            <th scope="row">{index + 1}</th>
                            <td 
                              className={item.completeStatus ? "completed" : ""} 
                              style={{ wordBreak: "break-word", minWidth: "150px" }}
                            >
                              {item.task_name}
                            </td>
                            <td>
                              <span className={getBadgeColor(item.priority || "Normal")}>
                                {item.priority || "Normal"}
                              </span>
                            </td>
                            <td style={{ minWidth: "220px", whiteSpace: "nowrap" }}>
                              <button 
                                className="btn btn-sm btn-primary me-2" 
                                onClick={() => startEdit(index)}
                                title="Edit Task"
                              >
                                ✎ Edit
                              </button>
                              <button 
                                className="btn btn-sm btn-success me-2" 
                                onClick={() => toggleComplete(index)}
                                title={item.completeStatus ? "Mark as Incomplete" : "Mark as Complete"}
                              >
                                {item.completeStatus ? "✕ Undo" : "✓ Done"}
                              </button>
                              <button 
                                className="btn btn-sm btn-danger" 
                                onClick={() => deleteTask(index)}
                                title="Delete Task"
                              >
                                🗑 Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center p-3 text-muted">
                            No tasks found. Add a new task above!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;