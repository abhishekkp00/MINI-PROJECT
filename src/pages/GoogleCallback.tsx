import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GoogleCallback: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = new URLSearchParams(location.search);
      const code = urlParams.get('code');
      const state = urlParams.get('state');
      const error = urlParams.get('error');

      if (error) {
        console.error('Google OAuth Error:', error);
        // Send error to parent window if in popup
        if (window.opener) {
          window.opener.postMessage({
            type: 'GOOGLE_AUTH_ERROR',
            error: error
          }, window.location.origin);
        } else {
          navigate('/login?error=google_auth_failed');
        }
        return;
      }

      if (code) {
        try {
          // Send the authorization code to your backend
          const response = await fetch('/api/auth/google', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code, state }),
          });

          if (response.ok) {
            const userData = await response.json();
            
            // Store the token
            localStorage.setItem('token', userData.token);
            
            // Send success to parent window if in popup
            if (window.opener) {
              window.opener.postMessage({
                type: 'GOOGLE_AUTH_SUCCESS',
                user: userData.user
              }, window.location.origin);
            } else {
              navigate('/dashboard');
            }
          } else {
            throw new Error('Failed to authenticate with Google');
          }
        } catch (error) {
          console.error('Google authentication failed:', error);
          
          if (window.opener) {
            window.opener.postMessage({
              type: 'GOOGLE_AUTH_ERROR',
              error: 'Authentication failed'
            }, window.location.origin);
          } else {
            navigate('/login?error=google_auth_failed');
          }
        }
      } else {
        console.error('No authorization code received');
        navigate('/login?error=google_auth_failed');
      }
    };

    handleCallback();
  }, [location, navigate]);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid rgba(255,255,255,0.3)',
          borderTop: '3px solid white',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 20px'
        }}></div>
        <h2>Completing Google Sign-in...</h2>
        <p>Please wait while we process your authentication.</p>
      </div>
    </div>
  );
};

export default GoogleCallback;