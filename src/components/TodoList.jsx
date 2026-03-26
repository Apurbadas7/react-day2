import React from 'react';

const TodoList = () => {
  // Start with an array of 4 tasks
  const tasks = [
    { id: 1, task: 'Learn React Core Concepts' },
    { id: 2, task: 'Build a Counter App' },
    { id: 3, task: 'Master useState and useEffect' },
    { id: 4, task: 'Build a Full Stack Application' }
  ];

  return (
    <div style={styles.container}>
      <h2>Exercise 5: Lists & Keys</h2>
      <ul style={styles.list}>
        {/* Mapping array into UI elements. A key is required! */}
        {tasks.map((item) => (
          <li key={item.id} style={styles.listItem}>
            <span>{item.task}</span>
            <button style={styles.deleteBtn}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '20px'
  },
  list: {
    listStyleType: 'none',
    padding: 0
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    borderBottom: '1px solid #eee',
    backgroundColor: '#f9f9f9',
    marginBottom: '5px'
  },
  deleteBtn: {
    backgroundColor: '#ff4d4f',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default TodoList;
