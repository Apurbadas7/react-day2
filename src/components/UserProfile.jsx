import React from 'react';

// Setting a default value for isAdmin using destructuring
const UserProfile = ({ username, age, isAdmin = false }) => {
  return (
    <div style={styles.card}>
      <h3>{username}</h3>
      <p>Age: {age}</p>
      <p>Role: {isAdmin ? 'Admin' : 'User'}</p>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ccc',
    padding: '10px 20px',
    borderRadius: '8px',
    margin: '10px 0',
    backgroundColor: '#f9f9f9',
    color: '#333'
  }
};

export default UserProfile;
