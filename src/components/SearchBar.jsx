import React, { useState } from 'react';

const SearchBar = () => {
  const [searchText, setSearchText] = useState('');

  const handleChange = (event) => {
    // event.target.value grabs the current text inside the input field
    setSearchText(event.target.value);
  };

  return (
    <div style={styles.container}>
      <h2>Exercise 3: Event Handling & Transitions</h2>
      <div style={styles.inputGroup}>
        <input 
          type="text" 
          value={searchText} 
          onChange={handleChange} 
          placeholder="Start typing..."
          style={styles.input}
        />
      </div>
      <div style={styles.output}>
        <p>Preview (Uppercase):</p>
        <strong>{searchText.toUpperCase()}</strong>
      </div>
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
  inputGroup: {
    marginBottom: '10px'
  },
  input: {
    padding: '8px',
    width: '100%',
    maxWidth: '300px',
    boxSizing: 'border-box'
  },
  output: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#f4f4f4',
    borderRadius: '4px',
    color: '#333'
  }
};

export default SearchBar;
