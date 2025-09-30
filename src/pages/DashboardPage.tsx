import React from 'react';
import { useAppSelector } from '../store/hooks';

const DashboardPage: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div className="dashboard-page" style={{ 
      minHeight: '100vh', 
      padding: '40px', 
      textAlign: 'center' 
    }}>
      <h1>Welcome to KVP Dashboard</h1>
      {user && (
        <div style={{ marginTop: '20px' }}>
          <h2>Hello, {user.firstName} {user.lastName}!</h2>
          <p>Email: {user.email}</p>
          <p>You have successfully logged in.</p>
        </div>
      )}
      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        background: 'rgba(255,255,255,0.1)', 
        borderRadius: '10px',
        maxWidth: '600px',
        margin: '40px auto 0'
      }}>
        <h3>🚧 Dashboard Under Construction 🚧</h3>
        <p>The main dashboard features are coming soon!</p>
      </div>
    </div>
  );
};

export default DashboardPage;