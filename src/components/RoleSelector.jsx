import { useState } from 'react';
import './RoleSelector.css';

export default function RoleSelector({ onSelectRole }) {
  return (
    <div className="role-selector-container">
      <div className="role-selector-content">
        <div className="role-header">
          <h1 className="role-title">🇳🇵 Nepal E-Government Portal</h1>
          <p className="role-subtitle">Select Your Access Level</p>
        </div>

        <div className="roles-grid">
          {/* Admin Role */}
          <div 
            onClick={() => onSelectRole('admin')}
            className="role-card admin-card"
          >
            <div className="role-icon">👨‍💼</div>
            <h2 className="role-name">Admin Dashboard</h2>
            <p className="role-description">
              Access the full portal including:
            </p>
            <ul className="role-features">
              <li>✓ View all citizen suggestions</li>
              <li>✓ Manage user feedback</li>
              <li>✓ Delete suggestions</li>
              <li>✓ View all portal content</li>
            </ul>
            <button className="role-btn admin-btn">
              Enter Admin Panel
            </button>
          </div>

          {/* User Role */}
          <div 
            onClick={() => onSelectRole('user')}
            className="role-card user-card"
          >
            <div className="role-icon">👤</div>
            <h2 className="role-name">User Portal</h2>
            <p className="role-description">
              Access as a citizen:
            </p>
            <ul className="role-features">
              <li>✓ View government initiatives</li>
              <li>✓ Learn about e-governance</li>
              <li>✓ Submit suggestions</li>
              <li>✓ Access official links</li>
            </ul>
            <button className="role-btn user-btn">
              Enter User Portal
            </button>
          </div>
        </div>

        <div className="role-footer">
          <p className="footer-text">
            🔒 This portal is secured. Your role determines what information you can access.
          </p>
        </div>
      </div>
    </div>
  );
}
