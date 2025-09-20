import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  const decrement = () => {
    setCount(prevCount => (prevCount > 0 ? prevCount - 1 : 0));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={styles.container}>
      <h1>Counter: {count}</h1>
      <div style={styles.buttonContainer}>
        <button onClick={decrement} style={styles.button}>-</button>
        <button onClick={increment} style={styles.button}>+</button>
        <button onClick={reset} style={styles.resetButton}>Reset</button>
      </div>
    </div>
  );
};

// Styling (optional)
const styles = {
  container: {
    textAlign: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  buttonContainer: {
    marginTop: '10px',
  },
  button: {
    fontSize: '20px',
    margin: '0 10px',
    padding: '10px 20px',
  },
  resetButton: {
    fontSize: '16px',
    marginLeft: '20px',
    padding: '10px 20px',
    backgroundColor: '#ccc',
  },
};

export default Counter;