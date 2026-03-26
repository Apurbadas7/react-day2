import React from 'react';
import UserProfile from './UserProfile';

const Dashboard = () => {
  return (
    <div style={styles.container}>
      <h2>Exercise 1: Functional Components & Props</h2>
      <UserProfile username="Alice" age={28} isAdmin={true} />
      <UserProfile username="Bob" age={35} isAdmin={false} />
      {/* Demonstrating default isAdmin value */}
      <UserProfile username="Charlie" age={22} />
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '20px'
  }
};

export default Dashboard;
