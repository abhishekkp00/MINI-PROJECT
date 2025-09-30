import React from 'react';
import './AuthLayout.css';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-card">
          <div className="auth-content">
            <div className="auth-header">
              <h1 className="auth-title">{title}</h1>
              {subtitle && <p className="auth-subtitle">{subtitle}</p>}
            </div>
            {children}
          </div>
        </div>
        
        {/* Right side preview */}
        <div className="auth-preview">
          <div className="preview-header">
            <h2>Designed for individuals</h2>
            <p>See the analytics and grow your date for Task remotely, from anywhere!</p>
          </div>
          
          <div className="preview-mockup">
            <div className="mockup-window">
              <div className="window-header">
                <div className="window-controls">
                  <span className="control red"></span>
                  <span className="control yellow"></span>
                  <span className="control green"></span>
                </div>
                <span className="window-title">Project Dashboard</span>
              </div>
              
              <div className="window-content">
                <div className="sidebar-preview">
                  <div className="nav-item">📊 Dashboard</div>
                  <div className="nav-item active">👥 Teams</div>
                  <div className="nav-item">💬 Messages</div>
                  <div className="nav-item">📅 Calendar</div>
                  <div className="nav-item">📋 Tasks</div>
                </div>
                
                <div className="main-preview">
                  <div className="task-card">
                    <span className="task-priority high">High</span>
                    <h3>Design Meeting</h3>
                    <p>Discuss the new Task Design for the windows Page project collaboration assignment.</p>
                    <div className="task-avatars">
                      <div className="avatar"></div>
                      <div className="avatar"></div>
                      <div className="avatar"></div>
                    </div>
                  </div>
                  
                  <div className="task-card">
                    <span className="task-priority low">Low</span>
                    <h3>Dribble Shot</h3>
                    <p>Creating the team UI design and illustration for the upcoming landing page website.</p>
                    <div className="task-avatars">
                      <div className="avatar"></div>
                      <div className="avatar"></div>
                    </div>
                  </div>
                  
                  <div className="task-card progress-card">
                    <h3>Project Progress</h3>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '78%'}}></div>
                    </div>
                    <span className="progress-text">78%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;