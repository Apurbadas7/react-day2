import React, { useState } from 'react';

const Counter = () => {
  // State is memory: when `count` changes, React re-renders this component
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h2>Exercise 2: Managing State with useState</h2>
      <div style={styles.counterDisplay}>
        <h1>{count}</h1>
      </div>
      <div style={styles.buttonGroup}>
        <button onClick={decrement} disabled={count === 0} style={styles.button}>Decrement</button>
        <button onClick={reset} style={styles.button}>Reset</button>
        <button onClick={increment} style={styles.button}>Increment</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  counterDisplay: {
    margin: '20px 0'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center'
  },
  button: {
    padding: '8px 16px',
    cursor: 'pointer'
  }
};

export default Counter;
