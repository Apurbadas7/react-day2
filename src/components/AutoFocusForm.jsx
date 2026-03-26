import React, { useRef, useEffect } from 'react';

const AutoFocusForm = () => {
  // useRef to hold a reference to the DOM element
  const inputRef = useRef(null);

  useEffect(() => {
    // When the component mounts (loads), we focus the input
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleManualFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div style={styles.container}>
      <h2>Exercise 6: Ref Prop (useRef)</h2>
      <div style={styles.formGroup}>
        <label style={styles.label}>First Name (Auto-focused):</label>
        <input 
          type="text" 
          ref={inputRef} 
          placeholder="I will be focused on load!" 
          style={styles.input}
        />
      </div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Last Name:</label>
        <input 
          type="text" 
          placeholder="I am just a normal input" 
          style={styles.input}
        />
      </div>
      <button onClick={handleManualFocus} style={styles.button}>
        Refocus First Name Field
      </button>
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
  formGroup: {
    marginBottom: '10px',
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    marginBottom: '5px',
    fontWeight: 'bold'
  },
  input: {
    padding: '8px',
    width: '100%',
    maxWidth: '300px',
    boxSizing: 'border-box'
  },
  button: {
    marginTop: '10px',
    padding: '8px 16px',
    cursor: 'pointer'
  }
};

export default AutoFocusForm;
