import React from "react";

export default function TodoList({ tasks, deleteTask }) {
  return (
    <div style={styles.listContainer}>
      {tasks.length === 0 ? (
        <p style={styles.empty}>No tasks yet! Add something.</p>
      ) : (
        tasks.map((task, index) => (
          <div key={index} style={styles.taskItem}>
            <span>{task}</span>
            <button onClick={() => deleteTask(index)} style={styles.deleteButton}>
              ❌
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  listContainer: { marginTop: "20px" },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "300px",
    margin: "10px auto",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#f9f9f950",
  },
  deleteButton: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    borderRadius: "5px",
  },
  empty: { color: "#888", fontStyle: "italic" },
};
