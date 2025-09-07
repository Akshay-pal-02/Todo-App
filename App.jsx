import React, { useState } from "react";
import TodoList from "./TodoList";

export default function App() {
  const [task, setTask] = useState("");      // input value store करने के लिए
  const [tasks, setTasks] = useState([]);    // सभी tasks store करने के लिए

  const addTask = () => {
    if (task.trim() === "") return; // खाली input नहीं जोड़ेंगे
    setTasks([...tasks, task]); // नया task list में add करना
    setTask(""); // input साफ़ करना
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks); // नया array set करना
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>To-Do List </h1>
      
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>
          Add
        </button>
      </div>

      <TodoList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

const styles = {
  container: { textAlign: "center", padding: "20px" },
  heading: { fontSize: "28px", color: "#5e0950ff" },
  inputContainer: { marginTop: "20px" },
  input: { padding: "10px", fontSize: "16px", width: "250px", marginRight: "10px" },
  addButton: { padding: "10px 20px", background: "#5e0950ff", color: "#ggg", border: "none", cursor: "pointer" },
};
