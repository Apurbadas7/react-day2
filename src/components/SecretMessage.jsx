import React, { useState } from 'react';

const SecretMessage = () => {
  const [showSecret, setShowSecret] = useState(false);

  return (
    <div style={styles.container}>
      <h2>Exercise 4: Conditional Rendering</h2>
      
      <div style={styles.controlGroup}>
        <label>
          <input 
            type="checkbox" 
            checked={showSecret} 
            onChange={(e) => setShowSecret(e.target.checked)} 
          />
          Reveal Secret Message
        </label>
      </div>

      {/* Using Logical && for Conditional Rendering */}
      {showSecret && (
        <div style={styles.secretBox}>
          <p>🤫 This is the super secret message! You checked the box.</p>
        </div>
      )}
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
  controlGroup: {
    marginBottom: '15px'
  },
  secretBox: {
    padding: '15px',
    backgroundColor: '#fff3cd',
    border: '1px solid #ffeeba',
    borderRadius: '4px',
    color: '#856404',
    fontWeight: 'bold'
  }
};

export default SecretMessage;
